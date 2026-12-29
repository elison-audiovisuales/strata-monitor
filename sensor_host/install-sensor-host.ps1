<#
  StrataSensorHost installer - registers the elevated CPU-temperature sensor
  for Strata Monitor. Self-elevates (UAC), copies the host to
  %ProgramFiles%\StrataMonitor\sensor and creates a logon task that runs it
  with highest privileges (serves http://127.0.0.1:8086/temps).
  Requires .NET 8 Runtime; installed automatically via winget if missing.
  Run:  powershell -NoProfile -ExecutionPolicy Bypass -File .\install-sensor-host.ps1
#>
$ErrorActionPreference = "Stop"
$src  = Split-Path -Parent $MyInvocation.MyCommand.Path
$dst  = Join-Path $env:ProgramFiles "StrataMonitor\sensor"
$task = "StrataSensorHost"

function Test-Admin {
  $id = [Security.Principal.WindowsIdentity]::GetCurrent()
  (New-Object Security.Principal.WindowsPrincipal($id)).IsInRole(
    [Security.Principal.WindowsBuiltInRole]::Administrator)
}
if (-not (Test-Admin)) {
  Start-Process powershell -Verb RunAs -ArgumentList @(
    "-NoProfile","-ExecutionPolicy","Bypass","-File","`"$($MyInvocation.MyCommand.Path)`"")
  exit
}

function Test-Net8 {
  # 1) dotnet --list-runtimes (mas fiable; el runtime pone dotnet en el PATH)
  $dn = $null
  if (Get-Command dotnet -ErrorAction SilentlyContinue) { $dn = "dotnet" }
  elseif (Test-Path "$env:ProgramFiles\dotnet\dotnet.exe") { $dn = "$env:ProgramFiles\dotnet\dotnet.exe" }
  if ($dn) {
    $out = & $dn --list-runtimes 2>$null | Out-String
    if ($out -match "Microsoft\.NETCore\.App 8\.") { return $true }
  }
  # 2) fallback registro (sharedfx no existe en todas las maquinas)
  foreach ($root in @(
    "HKLM:\SOFTWARE\dotnet\Setup\InstalledVersions\x64\sharedfx\Microsoft.NETCore.App",
    "HKLM:\SOFTWARE\dotnet\Setup\InstalledVersions\x86\sharedfx\Microsoft.NETCore.App")) {
    if (Test-Path $root) {
      $vers = (Get-ItemProperty $root).PSObject.Properties |
        Where-Object { $_.Name -notlike "PS*" } | ForEach-Object { $_.Name }
      if ($vers | Where-Object { $_ -like "8.*" }) { return $true }
    }
  }
  return $false
}

if (-not (Test-Net8)) {
  Write-Host "[i] .NET 8 Runtime not detected."
  if (Get-Command winget -ErrorAction SilentlyContinue) {
    Write-Host "[i] Installing .NET 8 Runtime via winget ..."
    winget install -e --id Microsoft.DotNet.Runtime.8 --silent `
      --accept-source-agreements --accept-package-agreements
  } else {
    Start-Process "https://dotnet.microsoft.com/download/dotnet/8.0"
    Write-Host "[!] Install the .NET 8 Runtime (x64) from the browser, then re-run this installer."
    Read-Host "Press Enter to exit"; exit 1
  }
}

Write-Host "[i] Copying sensor host to $dst ..."
New-Item -ItemType Directory -Force -Path $dst | Out-Null
Copy-Item (Join-Path $src "StrataSensorHost.exe") $dst -Force
Copy-Item (Join-Path $src "*.dll") $dst -Force

$user = "$env:USERDOMAIN\$env:USERNAME"
Write-Host "[i] Registering task '$task' (user=$user, Highest, at logon) ..."
$action    = New-ScheduledTaskAction -Execute (Join-Path $dst "StrataSensorHost.exe") -WorkingDirectory $dst
$trigger   = New-ScheduledTaskTrigger -AtLogOn -User $user
$principal = New-ScheduledTaskPrincipal -UserId $user -LogonType Interactive -RunLevel Highest
$settings  = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
               -StartWhenAvailable -ExecutionTimeLimit ([TimeSpan]::Zero)
Register-ScheduledTask -TaskName $task -Action $action -Trigger $trigger `
  -Principal $principal -Settings $settings -Force | Out-Null
Start-ScheduledTask -TaskName $task

Start-Sleep -Seconds 3
try {
  $r = Invoke-WebRequest "http://127.0.0.1:8086/temps" -UseBasicParsing -TimeoutSec 5
  Write-Host "[OK] Sensor host running: $($r.Content)"
} catch {
  Write-Host "[!] Task started but :8086 is not answering yet (check firewall / UAC)."
}
Read-Host "Press Enter to exit"