using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using LibreHardwareMonitor.Hardware;

// Motor de sensores headless del monitor Strata. Lee la temperatura de CPU
// (LibreHardwareMonitorLib = el mismo motor que la GUI de LHM) y la sirve en
// http://127.0.0.1:8086/temps como {"cpu_temps":[..],"status":".."}.
// TcpListener (no HttpListener) para evitar ACLs de http.sys.
class SensorHost
{
    static Computer _computer;
    static readonly object _lock = new object();
    static List<float> _temps = new List<float>();
    static string _status = "starting";
    static bool _diag = false;

    static void Main()
    {
        int port = 8086;
        Log("host start pid=" + System.Diagnostics.Process.GetCurrentProcess().Id);
        try
        {
            var c = new Computer { IsCpuEnabled = true };
            c.Open();
            _computer = c;
            _status = "opened";
            Log("computer opened");
            try { var hws = c.Hardware.ToArray(); Log("hw count=" + hws.Length + " types=" + string.Join(",", hws.Select(h => h.HardwareType.ToString()))); } catch (Exception e) { Log("hw enum: " + e); }
        }
        catch (Exception e)
        {
            _computer = null;
            _status = "open_failed";
            Log("open failed: " + e);
        }

        var t = new Thread(ReadLoop) { IsBackground = true };
        t.Start();

        var tcp = new TcpListener(IPAddress.Loopback, port);
        tcp.Start();
        Log("listening 127.0.0.1:" + port);
        while (true)
        {
            try
            {
                using (var conn = tcp.AcceptTcpClient())
                {
                    var ns = conn.GetStream();
                    var buf = new byte[2048];
                    try { ns.Read(buf, 0, buf.Length); } catch { }
                    string json;
                    lock (_lock)
                        json = "{\"cpu_temps\":[" +
                               string.Join(",", _temps.Select(v => v.ToString("0.0", CultureInfo.InvariantCulture))) +
                               "],\"status\":\"" + _status + "\"}";
                    byte[] body = Encoding.UTF8.GetBytes(json);
                    byte[] head = Encoding.ASCII.GetBytes(
                        "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: " +
                        body.Length + "\r\nAccess-Control-Allow-Origin: *\r\nConnection: close\r\n\r\n");
                    ns.Write(head, 0, head.Length);
                    ns.Write(body, 0, body.Length);
                    ns.Flush();
                }
            }
            catch (Exception e) { Log("conn: " + e); }
        }
    }

    static void ReadLoop()
    {
        while (true)
        {
            try { ReadTemps(); }
            catch (Exception e) { lock (_lock) _status = "read_failed"; Log("read: " + e); }
            Thread.Sleep(2000);
        }
    }

    static void ReadTemps()
    {
        var c = _computer;
        if (c == null) return;
        if (!_diag)
        {
            _diag = true;
            int cpu = 0, ts = 0, nn = 0;
            foreach (var hw in c.Hardware)
                if (hw.HardwareType == HardwareType.Cpu)
                { cpu++; hw.Update(); foreach (var s in hw.Sensors) if (s.SensorType == SensorType.Temperature) { ts++; if (s.Value.HasValue) nn++; } }
            Log("diag cpu=" + cpu + " tempSensors=" + ts + " nonNull=" + nn);
        }
        var list = new List<float>();
        foreach (var hw in c.Hardware)
        {
            if (hw.HardwareType != HardwareType.Cpu) continue;
            hw.Update();
            float? coreMax = null;
            var cores = new List<float>();
            foreach (var s in hw.Sensors)
            {
                if (s.SensorType != SensorType.Temperature || !s.Value.HasValue) continue;
                var name = s.Name ?? "";
                if (string.Equals(name, "Core Max", StringComparison.OrdinalIgnoreCase))
                    coreMax = s.Value;
                else if (name.StartsWith("CPU Core #") &&
                         name.IndexOf("TjMax", StringComparison.OrdinalIgnoreCase) < 0)
                    cores.Add(s.Value.Value);
            }
            float? v = coreMax ?? (cores.Count > 0 ? (float?)cores.Max() : null);
            if (v.HasValue) list.Add(v.Value);
        }
        lock (_lock) { _temps = list; _status = "ok"; }
    }

    static void Log(string msg)
    {
        try
        {
            File.AppendAllText(Path.Combine(AppContext.BaseDirectory, "sensor_host.log"),
                DateTime.Now.ToString("s") + "  " + msg + Environment.NewLine);
        }
        catch { }
    }
}