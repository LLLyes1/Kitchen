param(
  [string]$ProjectRoot = "C:\Users\lijk\Documents\Kitchen",
  [string]$OutDir = "$env:USERPROFILE\Desktop",
  [string]$NamePrefix = "Kitchen-release"
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path $ProjectRoot)) {
  throw "ProjectRoot 不存在: $ProjectRoot"
}

if (-not (Test-Path $OutDir)) {
  New-Item -ItemType Directory -Path $OutDir | Out-Null
}

$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$zipPath = Join-Path $OutDir "$NamePrefix-$stamp.zip"

Set-Location $ProjectRoot

$exclude = @(
  ".git",
  ".chrome-headless",
  ".chrome-headless-*",
  ".edge-headless",
  "*.log",
  "*.err.log",
  "*.tmp*"
)

$tarArgs = @("-a", "-cf", $zipPath)
foreach ($pattern in $exclude) {
  $tarArgs += "--exclude=$pattern"
}
$tarArgs += "."

tar @tarArgs

if (-not (Test-Path $zipPath)) {
  throw "打包失败，未生成文件: $zipPath"
}

$size = [math]::Round((Get-Item $zipPath).Length / 1MB, 2)
Write-Host "打包完成: $zipPath ($size MB)"
Write-Host ""
Write-Host "下一步：上传这个 zip 到服务器 /root/Kitchen-latest.zip，然后在服务器执行："
Write-Host "bash /opt/Kitchen/ops/deploy-from-zip.sh /root/Kitchen-latest.zip"
