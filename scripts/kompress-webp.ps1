param(
    [string]$PublicPath  = (Resolve-Path "$PSScriptRoot\..\public").Path,
    [int]$Quality        = 15,          # Lebih rendah = lebih kecil (0-100)
    [int]$CompLevel      = 6,           # Max compression (0-6)
    [int]$Passes         = 10,          # Multi-pass optimization
    [switch]$DryRun,
    [switch]$KeepOriginal
)

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

# Validasi
if (-not (Test-Path $PublicPath)) {
    Write-Host "ERROR: Folder public tidak ditemukan: $PublicPath" -ForegroundColor Red
    exit 1
}

if (-not (Get-Command cwebp -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: cwebp tidak ditemukan!" -ForegroundColor Red
    Write-Host "Install: scoop install webp" -ForegroundColor Yellow
    exit 1
}

Write-Host "`n=== KONVERSI JPG/PNG KE WEBP ===" -ForegroundColor Cyan
Write-Host "Folder: $PublicPath" -ForegroundColor Gray
Write-Host "Quality: $Quality (Ultra Compressed)" -ForegroundColor Gray
if ($DryRun) { Write-Host "MODE: DRY RUN" -ForegroundColor Yellow }

# Scan HANYA jpg/jpeg/png (skip webp yang sudah ada)
Write-Host "`nScanning..." -ForegroundColor Cyan
$files = Get-ChildItem -Path $PublicPath -Recurse -Include "*.jpg","*.jpeg","*.png" -File

if ($files.Count -eq 0) { 
    Write-Host "Tidak ada file JPG/PNG ditemukan." -ForegroundColor Yellow
    exit 0 
}

Write-Host "Ditemukan $($files.Count) file untuk dikonversi`n" -ForegroundColor Green

$stats = @{
    Converted = 0
    Failed = 0
    TotalOriginal = 0
    TotalNew = 0
}

foreach ($file in $files) {
    $relPath = $file.FullName.Substring($PublicPath.Length + 1)
    $webpPath = [IO.Path]::ChangeExtension($file.FullName, ".webp")
    
    if ($DryRun) {
        $sizeKB = [math]::Round($file.Length / 1KB, 1)
        Write-Host "[DRY] $relPath ($sizeKB KB)" -ForegroundColor DarkYellow
        $stats.Converted++
        $stats.TotalOriginal += $file.Length
        continue
    }
    
    try {
        # Command cwebp dengan kompresi maksimal
        $cwebpArgs = @(
            "-q", $Quality.ToString(),
            "-m", $CompLevel.ToString(),
            "-pass", $Passes.ToString(),
            "-sharp_yuv",
            "-mt",
            "-resize", "0", "0",  # Maintain original size
            $file.FullName,
            "-o", $webpPath
        )
        
        $process = Start-Process -FilePath "cwebp" -ArgumentList $cwebpArgs `
            -Wait -NoNewWindow -PassThru -RedirectStandardError "$env:TEMP\cwebp.log"
        
        if ($process.ExitCode -ne 0 -or -not (Test-Path $webpPath)) {
            Write-Host "FAIL: $relPath" -ForegroundColor Red
            $stats.Failed++
            continue
        }
        
        $originalSize = $file.Length
        $newSize = (Get-Item $webpPath).Length
        $saved = $originalSize - $newSize
        $percent = [math]::Round((1 - $newSize / $originalSize) * 100, 1)
        
        $stats.TotalOriginal += $originalSize
        $stats.TotalNew += $newSize
        $stats.Converted++
        
        # Hapus file asli (kecuali pakai -KeepOriginal)
        if (-not $KeepOriginal) {
            Remove-Item $file.FullName -Force
        }
        
        $newSizeKB = [math]::Round($newSize / 1KB, 1)
        $savedKB = [math]::Round($saved / 1KB, 1)
        
        if ($percent -gt 0) {
            Write-Host "OK: $([IO.Path]::GetFileName($webpPath)) - $newSizeKB KB (-$savedKB KB / -$percent%)" -ForegroundColor Green
        } else {
            Write-Host "OK: $([IO.Path]::GetFileName($webpPath)) - $newSizeKB KB" -ForegroundColor DarkGreen
        }
    }
    catch {
        Write-Host "ERROR: $relPath - $_" -ForegroundColor Red
        $stats.Failed++
    }
}

# Summary
$origMB = [math]::Round($stats.TotalOriginal / 1MB, 2)
$newMB = [math]::Round($stats.TotalNew / 1MB, 2)
$savedMB = [math]::Round($origMB - $newMB, 2)
$savedPercent = if ($origMB -gt 0) { [math]::Round($savedMB / $origMB * 100, 1) } else { 0 }

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "RINGKASAN" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Dikonversi : $($stats.Converted) file" -ForegroundColor Green
Write-Host "Gagal      : $($stats.Failed) file" -ForegroundColor $(if ($stats.Failed -gt 0) {"Red"} else {"Green"})
Write-Host "----------------------------------------"
Write-Host "Ukuran awal: $origMB MB" -ForegroundColor Yellow
Write-Host "Ukuran akhir: $newMB MB" -ForegroundColor Green
Write-Host "Hemat      : $savedMB MB (-$savedPercent%)" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan

if (-not $KeepOriginal -and -not $DryRun) {
    Write-Host "`n[INFO] File JPG/PNG asli telah dihapus!" -ForegroundColor Yellow
    Write-Host "Semua file sekarang berformat WebP" -ForegroundColor Cyan
}