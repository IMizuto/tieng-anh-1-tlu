param(
    [int]$Port = 8080
)

$ErrorActionPreference = 'Stop'
$Python = 'D:\Python\python.EXE'
if (-not (Test-Path $Python)) {
    throw "Không tìm thấy Python tại $Python"
}

Write-Host "TA1 Exam Prep Server: http://127.0.0.1:$Port/app/" -ForegroundColor Cyan
Write-Host "Nhấn Ctrl+C để dừng server." -ForegroundColor Yellow

& $Python -m http.server $Port --bind 127.0.0.1 --directory $PSScriptRoot
