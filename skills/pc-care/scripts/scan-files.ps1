# ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
# Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
# Licensed under the MIT License. See LICENSE in the project root.

<#
.SYNOPSIS
  ClaudeMax file scanner. Hashes files, scans them with Microsoft Defender and looks the
  SHA-256 up on VirusTotal. Files are uploaded only with -Upload, after the user agrees,
  because uploaded files can be shared with security researchers.
.EXAMPLE
  .\scan-files.ps1 -Path C:\Users\me\Downloads\setup.exe
  .\scan-files.ps1 -Path D:\Downloads -Recurse -Json
  $env:VT_API_KEY = '<key>'; .\scan-files.ps1 -Path .\file.zip -Upload
#>
param(
  [Parameter(Mandatory)] [string]$Path,
  [switch]$Recurse,
  [switch]$Upload,
  [switch]$NoDefender,
  [int]$Max = 50,
  [switch]$Json
)
$ErrorActionPreference = 'Stop'
$files = @(if (Test-Path $Path -PathType Container) {
  Get-ChildItem -Path $Path -File -Recurse:$Recurse | Sort-Object LastWriteTime -Descending | Select-Object -First $Max
} else { Get-Item $Path })
$key = $env:VT_API_KEY
$rows = @()
foreach ($f in $files) {
  $hash = (Get-FileHash -Path $f.FullName -Algorithm SHA256).Hash.ToLower()
  $row = [ordered]@{ file = $f.FullName; sizeKB = [math]::Round($f.Length / 1KB, 1); sha256 = $hash
    signature = (Get-AuthenticodeSignature -FilePath $f.FullName -ErrorAction SilentlyContinue).Status.ToString()
    virustotal = "https://www.virustotal.com/gui/file/$hash" }
  if ($key) {
    try {
      $vt = Invoke-RestMethod -Uri "https://www.virustotal.com/api/v3/files/$hash" -Headers @{ 'x-apikey' = $key }
      $st = $vt.data.attributes.last_analysis_stats
      $row.vtMalicious = $st.malicious; $row.vtSuspicious = $st.suspicious; $row.vtEngines = $st.malicious + $st.suspicious + $st.undetected + $st.harmless
    } catch {
      if ($_.Exception.Response.StatusCode.value__ -eq 404) {
        $row.vt = 'unknown to VirusTotal'
        if ($Upload) {
          if ($f.Length -gt 32MB) { $row.vt = 'unknown, too large for direct upload (32 MB)' }
          else {
            $boundary = [guid]::NewGuid().ToString()
            $bytes = [IO.File]::ReadAllBytes($f.FullName)
            $enc = [Text.Encoding]::GetEncoding('iso-8859-1')
            $body = "--$boundary`r`nContent-Disposition: form-data; name=`"file`"; filename=`"$($f.Name)`"`r`nContent-Type: application/octet-stream`r`n`r`n" + $enc.GetString($bytes) + "`r`n--$boundary--`r`n"
            $up = Invoke-RestMethod -Uri 'https://www.virustotal.com/api/v3/files' -Method Post -Headers @{ 'x-apikey' = $key } -ContentType "multipart/form-data; boundary=$boundary" -Body $enc.GetBytes($body)
            $row.vt = 'uploaded, analysis queued'; $row.vtAnalysis = $up.data.id
          }
        }
      } else { $row.vt = "lookup failed: $($_.Exception.Message)" }
    }
  } else { $row.vt = 'no VT_API_KEY set: open the virustotal link to check the hash' }
  $rows += $row
}
$defender = 'skipped'
if (-not $NoDefender -and (Get-Command Start-MpScan -ErrorAction SilentlyContinue)) {
  $before = @(Get-MpThreatDetection -ErrorAction SilentlyContinue).Count
  Start-MpScan -ScanType CustomScan -ScanPath (Resolve-Path $Path).Path
  $after = @(Get-MpThreatDetection -ErrorAction SilentlyContinue).Count
  $defender = if ($after -gt $before) { "threats found: $($after - $before)" } else { 'clean' }
}
$bad = @($rows | Where-Object { $_.vtMalicious -gt 0 }).Count
$result = [ordered]@{ tool = 'scan-files'; time = (Get-Date).ToString('s'); scanned = $rows.Count; defender = $defender
  vtFlagged = $bad; verdict = $(if ($bad -gt 0 -or $defender -like 'threats*') { 'danger' } else { 'clean' }); files = $rows }
if ($Json) { $result | ConvertTo-Json -Depth 4 } else {
  $rows | ForEach-Object { Write-Host ("{0}`n   sha256 {1}  signature {2}  VT {3}" -f $_.file, $_.sha256, $_.signature, $(if ($null -ne $_.vtMalicious) { "$($_.vtMalicious)/$($_.vtEngines) engines flag it" } else { $_.vt })) }
  Write-Host "Defender: $defender. Verdict: $($result.verdict)"
}
