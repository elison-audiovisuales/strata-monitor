<#
  StrataSensorHost uninstaller - stops and removes the elevated CPU-temperature
  task and its files (%ProgramFiles%\StrataMonitor). Self-elevates (UAC).
  Run:  powershell -NoProfile -ExecutionPolicy Bypass -File .\uninstall-sensor-host.ps1
#>
$ErrorActionPreference = "SilentlyContinue"
$task = "StrataSensorHost"
$dst  = Join-Path $env:ProgramFiles "StrataMonitor"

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

Stop-ScheduledTask  -TaskName $task
Unregister-ScheduledTask -TaskName $task -Confirm:$false
Remove-Item $dst -Recurse -Force
Write-Host "[OK] StrataSensorHost task and files removed."
Read-Host "Press Enter to exit"