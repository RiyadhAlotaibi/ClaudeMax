# ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
# Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
# Licensed under the MIT License. See LICENSE in the project root.

<#
.SYNOPSIS
  ClaudeMax device control: fast, scriptable actions on Windows instead of slow
  click-by-click control. Read-only actions run freely; changing actions are noted.
.EXAMPLE
  .\device.ps1 info                       # machine summary
  .\device.ps1 open-url https://github.com # default browser
  .\device.ps1 open-app notepad
  .\device.ps1 windows                    # visible windows
  .\device.ps1 focus "Visual Studio Code"
  .\device.ps1 screenshot C:\temp\shot.png
  .\device.ps1 clip-get / clip-set "text"
  .\device.ps1 browsers                   # installed browsers and the default one
  .\device.ps1 notify "Build finished"
  .\device.ps1 kill <process-name>        # (ask first)
  .\device.ps1 lock                       # (ask first)
#>
param([Parameter(Position = 0)] [string]$Action = 'help', [Parameter(Position = 1, ValueFromRemainingArguments)] [string[]]$Rest)
$ErrorActionPreference = 'Stop'
$arg = ($Rest -join ' ')

switch ($Action) {
  'info' {
    $os = Get-CimInstance Win32_OperatingSystem; $cs = Get-CimInstance Win32_ComputerSystem
    [ordered]@{ computer = $env:COMPUTERNAME; user = $env:USERNAME; os = "$($os.Caption) $($os.Version)"
      ramGB = [math]::Round($cs.TotalPhysicalMemory / 1GB, 1); uptimeDays = [math]::Round(((Get-Date) - $os.LastBootUpTime).TotalDays, 1)
      powershell = $PSVersionTable.PSVersion.ToString() } | ConvertTo-Json
  }
  'open-url' { if ($arg -notmatch '^https?://') { throw 'Give a full http(s) URL' }; Start-Process $arg; "Opened $arg" }
  'open-app' { Start-Process $arg; "Started $arg" }
  'open-folder' { Start-Process explorer.exe -ArgumentList (Resolve-Path $arg).Path }
  'windows' {
    Get-Process | Where-Object { $_.MainWindowTitle } | Sort-Object ProcessName |
      ForEach-Object { '{0,-24} {1,7}  {2}' -f $_.ProcessName, $_.Id, $_.MainWindowTitle }
  }
  'focus' {
    Add-Type -Namespace CM -Name Win -MemberDefinition '[DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h); [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int n);'
    $p = Get-Process | Where-Object { $_.MainWindowTitle -like "*$arg*" -or $_.ProcessName -like "*$arg*" } | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
    if (-not $p) { throw "No window matches $arg" }
    [void][CM.Win]::ShowWindow($p.MainWindowHandle, 9); [void][CM.Win]::SetForegroundWindow($p.MainWindowHandle); "Focused $($p.MainWindowTitle)"
  }
  'screenshot' {
    Add-Type -AssemblyName System.Windows.Forms, System.Drawing
    $out = if ($arg) { $arg } else { Join-Path $env:TEMP ("claudemax-shot-{0:yyyyMMdd-HHmmss}.png" -f (Get-Date)) }
    $b = [System.Windows.Forms.SystemInformation]::VirtualScreen
    $bmp = New-Object System.Drawing.Bitmap $b.Width, $b.Height
    $g = [System.Drawing.Graphics]::FromImage($bmp); $g.CopyFromScreen($b.Left, $b.Top, 0, 0, $bmp.Size)
    $bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png); $g.Dispose(); $bmp.Dispose(); $out
  }
  'clip-get' { Get-Clipboard -Raw }
  'clip-set' { Set-Clipboard -Value $arg; 'Copied to clipboard' }
  'browsers' {
    $prog = (Get-ItemProperty 'HKCU:\Software\Microsoft\Windows\Shell\Associations\UrlAssociations\https\UserChoice' -ErrorAction SilentlyContinue).ProgId
    $exes = [ordered]@{ Chrome = 'chrome.exe'; Edge = 'msedge.exe'; Brave = 'brave.exe'; Firefox = 'firefox.exe'; Opera = 'opera.exe'; Vivaldi = 'vivaldi.exe' }
    $found = [ordered]@{}
    foreach ($k in $exes.Keys) {
      foreach ($root in 'HKCU:', 'HKLM:', 'HKLM:\SOFTWARE\WOW6432Node') {
        $key = "$root\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\$($exes[$k])" -replace 'WOW6432Node\\SOFTWARE', 'WOW6432Node'
        $v = (Get-ItemProperty $key -ErrorAction SilentlyContinue).'(default)'
        if ($v -and (Test-Path $v.Trim('"'))) { $found[$k] = $v.Trim('"'); break }
      }
    }
    [ordered]@{ defaultProgId = $prog; installed = $found } | ConvertTo-Json
  }
  'notify' {
    Add-Type -AssemblyName System.Windows.Forms
    $n = New-Object System.Windows.Forms.NotifyIcon; $n.Icon = [System.Drawing.SystemIcons]::Information; $n.Visible = $true
    $n.ShowBalloonTip(5000, 'ClaudeMax', $arg, 'Info'); Start-Sleep -Seconds 6; $n.Dispose(); 'Notified'
  }
  'kill' { Stop-Process -Name $arg -Confirm:$false; "Stopped $arg" }
  'lock' { rundll32.exe user32.dll, LockWorkStation }
  default { Get-Help $PSCommandPath -Examples | Out-String }
}
