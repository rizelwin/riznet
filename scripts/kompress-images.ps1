# kompress-images.ps1

$projectRoot = "$PSScriptRoot\.."
$publicDir = Join-Path $projectRoot "public"

if (!(Get-Command magick -ErrorAction SilentlyContinue)) {
    Write-Host "❌ ImageMagick tidak ditemukan. Install dulu dari https://imagemagick.org" -ForegroundColor Red
    exit 1
}

Write-Host "🔍 Mencari gambar di: $publicDir" -ForegroundColor Cyan

$extensions = @("*.jpg", "*.jpeg", "*.png", "*.webp")

foreach ($ext in $extensions) {
    $files = Get-ChildItem -Path $publicDir -Recurse -Include $ext
    foreach ($file in $files) {
        $originalSize = (Get-Item $file.FullName).Length
        Write-Host "🔄 Memproses: $($file.FullName)" -ForegroundColor Yellow


        if ($ext -like "*.png") {
            magick convert "$($file.FullName)" -strip -quality 85 -define png:compression-level=9 "$($file.FullName).tmp" && Move-Item "$($file.FullName).tmp" $file.FullName -Force
        }
        elseif ($ext -like "*.webp") {
            magick convert "$($file.FullName)" -strip -quality 80 "$($file.FullName).tmp" && Move-Item "$($file.FullName).tmp" $file.FullName -Force
        }
        else {
            magick convert "$($file.FullName)" -strip -quality 85 "$($file.FullName).tmp" && Move-Item "$($file.FullName).tmp" $file.FullName -Force
        }

        $newSize = (Get-Item $file.FullName).Length
        $saved = [math]::Round(($originalSize - $newSize) / 1KB, 2)
        Write-Host " Selesai. Hemat: ${saved} KB" -ForegroundColor Green
    }
}

Write-Host "Semua gambar telah dikompres!" -ForegroundColor Magenta