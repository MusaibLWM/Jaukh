$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
npm.cmd ci
if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed.' }
npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw 'Next.js build failed.' }
foreach ($page in @('index.html','menu/index.html','contact/index.html')) {
  if (-not (Test-Path (Join-Path 'out' $page))) { throw "Missing output: $page" }
}
$zip = Join-Path $PSScriptRoot 'joukh-siteground-upload.zip'
if (Test-Path $zip) { Remove-Item $zip }
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory((Join-Path $PSScriptRoot 'out'), $zip)
Write-Host "Upload this ZIP to public_html/newsite and extract: $zip"
