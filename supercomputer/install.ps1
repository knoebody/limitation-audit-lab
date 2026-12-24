[CmdletBinding()]
param(
  [switch]$DryRun,
  [switch]$Resume,
  [switch]$SkipMedia,
  [string]$Distro = 'Ubuntu-24.04'
)

$ErrorActionPreference = 'Stop'

function Write-Step { param([string]$Message) Write-Host "==> $Message" -ForegroundColor Cyan }
function Write-Warn { param([string]$Message) Write-Host "WARN: $Message" -ForegroundColor Yellow }

function Test-IsAdmin {
  $identity = [Security.Principal.WindowsIdentity]::GetCurrent()
  $principal = New-Object Security.Principal.WindowsPrincipal($identity)
  return $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
}

function Get-Summary {
  $summary = [ordered]@{}
  try { $summary.RamGB = [math]::Round((Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory / 1GB) } catch { $summary.RamGB = $null }
  try { $summary.GPU = @(Get-CimInstance Win32_VideoController | Select-Object -ExpandProperty Name) } catch { $summary.GPU = @() }
  try { $summary.FreeDiskGB = [math]::Round((Get-PSDrive -Name C).Free / 1GB) } catch { $summary.FreeDiskGB = $null }
  try {
    $cpu = Get-CimInstance Win32_Processor
    $summary.Cpu = $cpu.Name
    $summary.LogicalProcessors = ($cpu | Measure-Object -Property NumberOfLogicalProcessors -Sum).Sum
  } catch { $summary.Cpu = $null }
  return $summary
}

$summary = Get-Summary

if ($DryRun) {
  Write-Host 'Supercomputer stack installer (dry run)'
  Write-Host ("  CPU: {0} ({1} logical processors)" -f $summary.Cpu, $summary.LogicalProcessors)
  Write-Host ("  RAM: {0} GB" -f $summary.RamGB)
  Write-Host ("  GPU: {0}" -f ($(if ($summary.GPU.Count) { $summary.GPU -join ', ' } else { 'not detected' })))
  Write-Host ("  Free C: {0} GB" -f $summary.FreeDiskGB)
  Write-Host ("  Admin: {0}; Resume mode: {1}; Distro: {2}" -f (Test-IsAdmin), $Resume, $Distro)
  $steps = @(
    'Enable WSL2 features and schedule this script to resume after the required reboot.',
    'Install Ubuntu 24.04 on WSL2 and cap WSL memory/CPU so Windows keeps headroom.',
    'Create the Linux user, enable systemd and copy the stack files into ~/stack.',
    'Install Docker Engine, llama.cpp, uv, the Docker Compose stack, LangGraph workspace and (unless -SkipMedia) ComfyUI.',
    'Print the local URLs for Open WebUI, Activepieces, OpenHands, LiteLLM and ComfyUI.'
  )
  Write-Step 'Dry run steps'
  for ($i = 0; $i -lt $steps.Count; $i++) { Write-Host ("  {0}. {1}" -f ($i + 1), $steps[$i]) }
  if ($summary.GPU.Count -and -not (($summary.GPU -join ' ') -match 'NVIDIA')) { Write-Warn 'No NVIDIA GPU detected in this environment; the real run needs an NVIDIA CUDA GPU for local inference.' }
  if ($summary.RamGB -and $summary.RamGB -lt 64) { Write-Warn 'Less than 64 GB RAM detected; the stack runs but large MoE models need more memory.' }
  exit 0
}

if (-not (Test-IsAdmin)) {
  Write-Host 'Requesting administrator rights...'
  $argList = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ('"' + $PSCommandPath + '"'))
  if ($Resume) { $argList += '-Resume' }
  if ($SkipMedia) { $argList += '-SkipMedia' }
  Start-Process -FilePath 'powershell.exe' -Verb RunAs -ArgumentList $argList
  exit 0
}

if ($Resume) {
  try { Unregister-ScheduledTask -TaskName 'SupercomputerStackResume' -Confirm:$false -ErrorAction SilentlyContinue } catch { }
}

if (-not $Resume) {
  Write-Step 'Enabling WSL2 Windows features'
  $needsReboot = $false
  foreach ($feature in @('Microsoft-Windows-Subsystem-Linux', 'VirtualMachinePlatform')) {
    $state = (Get-WindowsOptionalFeature -Online -FeatureName $feature).State
    if ($state -ne 'Enabled') {
      Enable-WindowsOptionalFeature -Online -FeatureName $feature -All -NoRestart | Out-Null
      $needsReboot = $true
    }
  }
  if ($needsReboot) {
    Write-Step 'Scheduling elevated continuation after reboot and restarting Windows'
    $resumeArgs = '-NoProfile -ExecutionPolicy Bypass -File "' + $PSCommandPath + '" -Resume'
    if ($SkipMedia) { $resumeArgs += ' -SkipMedia' }
    $action = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument $resumeArgs
    $trigger = New-ScheduledTaskTrigger -AtLogOn
    $principal = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive -RunLevel Highest
    Register-ScheduledTask -TaskName 'SupercomputerStackResume' -Action $action -Trigger $trigger -Principal $principal -Force | Out-Null
    Restart-Computer -Force
    exit 0
  }
}

if (-not (Get-Command wsl.exe -ErrorAction SilentlyContinue)) { throw 'wsl.exe not found. Update Windows and enable the WSL optional feature first.' }

Write-Step 'Configuring WSL memory and CPU limits'
if ($summary.RamGB -and $summary.RamGB -gt 48) {
  $wslMemory = [math]::Max(32, $summary.RamGB - 32)
  $procCount = if ($summary.LogicalProcessors) { [math]::Max(4, [int]$summary.LogicalProcessors - 4) } else { 8 }
  $wslConfig = "[wsl2]`nmemory=${wslMemory}GB`nprocessors=$procCount`nswap=16GB`nlocalhostForwarding=true`n"
  Set-Content -Path (Join-Path $env:USERPROFILE '.wslconfig') -Value $wslConfig -Encoding ASCII
}

Write-Step "Ensuring the $Distro WSL distribution is installed"
& wsl.exe --set-default-version 2 | Out-Null
$existing = (& wsl.exe -l -q 2>$null) -replace "`0", ''
if (-not ($existing -match [regex]::Escape($Distro))) {
  & wsl.exe --install -d $Distro --no-launch
  if ($LASTEXITCODE -ne 0) { throw "wsl --install -d $Distro failed with exit code $LASTEXITCODE" }
}
& wsl.exe --shutdown

Write-Step 'Creating the Linux user and enabling systemd inside WSL'
$setup = @'
set -e
if ! id ai >/dev/null 2>&1; then
  useradd -m -s /bin/bash ai
  echo 'ai ALL=(ALL) NOPASSWD:ALL' > /etc/sudoers.d/90-ai
  chmod 440 /etc/sudoers.d/90-ai
fi
printf '[boot]\nsystemd=true\n\n[user]\ndefault=ai\n' > /etc/wsl.conf
'@
$setupB64 = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($setup))
& wsl.exe -d $Distro -u root -- bash -lc "echo $setupB64 | base64 -d | bash"
if ($LASTEXITCODE -ne 0) { throw 'Failed to configure the WSL distribution.' }
& wsl.exe --shutdown

Write-Step 'Copying stack files into the WSL home folder'
$wslSource = (& wsl.exe -d $Distro -u ai -- wslpath -a $PSScriptRoot).Trim()
if ($LASTEXITCODE -ne 0 -or -not $wslSource) { throw 'Could not convert the stack folder path for WSL. Run this script from the supercomputer folder of the repository.' }
$copyCommand = 'mkdir -p "$HOME/stack" && cp -a "$0"/. "$HOME/stack/" && chmod +x "$HOME/stack/provision.sh"'
& wsl.exe -d $Distro -u ai -- bash -lc $copyCommand $wslSource
if ($LASTEXITCODE -ne 0) { throw 'Copying stack files into WSL failed.' }

Write-Step 'Provisioning Docker, llama.cpp, uv and the local services (this can take a while)'
$skip = if ($SkipMedia) { '1' } else { '0' }
$provisionCommand = "export SKIP_MEDIA=$skip; cd `"`$HOME/stack`" && ./provision.sh"
& wsl.exe -d $Distro -u ai -- bash -lc $provisionCommand
if ($LASTEXITCODE -ne 0) { throw "provision.sh failed with exit code $LASTEXITCODE" }

Write-Step 'Done'
Write-Host 'The stack is running inside WSL2. Open http://localhost:3000, http://localhost:8080, http://localhost:8000 and http://localhost:4000 from Windows.'
Write-Host 'Start llama.cpp model servers on ports 8081-8083 (see supercomputer/README.md) and ComfyUI on 8188, then create your admin accounts in the UIs.'
