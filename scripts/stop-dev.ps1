$projectPath = (Resolve-Path "$PSScriptRoot\..").Path

$processes = Get-CimInstance Win32_Process | Where-Object {
  $_.CommandLine -and
  $_.CommandLine.Contains($projectPath) -and
  ($_.CommandLine -match "vite|tsx|concurrently|esbuild|npx-cli")
}

if (-not $processes) {
  Write-Host "No hay procesos dev de este proyecto para cerrar."
  exit 0
}

foreach ($process in $processes) {
  try {
    Stop-Process -Id $process.ProcessId -Force -ErrorAction Stop
    Write-Host "Cerrado PID $($process.ProcessId)"
  } catch {
    Write-Host "PID $($process.ProcessId) ya no estaba activo."
  }
}
