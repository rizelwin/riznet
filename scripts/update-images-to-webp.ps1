param(
    [string]$ContentPath = (Resolve-Path "$PSScriptRoot\..\content\articles").Path,
    [string]$PublicPath  = (Resolve-Path "$PSScriptRoot\..\public").Path,
    [int]$Quality        = 60,
    [switch]$DryRun
)

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

# Validasi cwebp
if (-not (Get-Command cwebp -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: cwebp tidak ditemukan!" -ForegroundColor Red
    Write-Host "Install: scoop install webp" -ForegroundColor Yellow
    exit 1
}

Write-Host "`n=== UPDATE IMAGES TO WEBP ===" -ForegroundColor Cyan
Write-Host "Content Path: $ContentPath" -ForegroundColor Gray
Write-Host "Public Path: $PublicPath" -ForegroundColor Gray
if ($DryRun) { Write-Host "MODE: DRY RUN" -ForegroundColor Yellow }

# Scan semua markdown files
$mdFiles = Get-ChildItem -Path $ContentPath -Recurse -Include "*.md" -File
Write-Host "Ditemukan $($mdFiles.Count) file markdown`n" -ForegroundColor Green

$stats = @{
    FilesProcessed = 0
    ImagesConverted = 0
    ReferencesUpdated = 0
    Failed = 0
}

$allImages = @{}  # Track semua gambar yang perlu di-convert

# Step 1: Extract semua referensi gambar dari markdown
foreach ($mdFile in $mdFiles) {
    $content = Get-Content $mdFile.FullName -Raw -Encoding UTF8
    $relPath = $mdFile.FullName.Substring((Resolve-Path "$PSScriptRoot\..").Path.Length + 1)
    
    # Pattern untuk match gambar di frontmatter dan content
    # Match: /og/xxx.jpg, /images/xxx.png, assets/xxx.jpg, dll
    $pattern = '["\''\(\s]*(\/?(?:og|images|assets|uploads)\/[^"''\)\s]+\.(?:jpg|jpeg|png))["\''\)\s]*'
    
    $matches = [regex]::Matches($content, $pattern, [System.Text.RegularExpressions.RegexOptions]::IgnoreCase)
    
    if ($matches.Count -gt 0) {
        Write-Host "File: $relPath" -ForegroundColor Gray
        foreach ($match in $matches) {
            $imgPath = $match.Groups[1].Value.Trim('"', "'", "(", ")", " ")
            
            # Bersihkan path dari query string atau anchor
            $imgPath = $imgPath.Split('?')[0].Split('#')[0]
            
            if ($imgPath -match '\.(jpg|jpeg|png)$') {
                if (-not $allImages.ContainsKey($imgPath)) {
                    $allImages[$imgPath] = @()
                }
                $allImages[$imgPath] += $mdFile.FullName
                
                $size = ""
                $fullPath = Join-Path $PublicPath $imgPath.TrimStart('/')
                if (Test-Path $fullPath) {
                    $size = " ($([math]::Round((Get-Item $fullPath).Length/1KB,1)) KB)"
                }
                
                Write-Host "  - $imgPath$size" -ForegroundColor DarkYellow
            }
        }
    }
}

Write-Host "`nTotal unique images found: $($allImages.Count)`n" -ForegroundColor Cyan

# Step 2: Convert semua gambar ke WebP
foreach ($imgPath in $allImages.Keys) {
    $fullPath = Join-Path $PublicPath $imgPath.TrimStart('/')
    $webpPath = [IO.Path]::ChangeExtension($fullPath, ".webp")
    
    if (-not (Test-Path $fullPath)) {
        Write-Host "WARNING: File tidak ditemukan: $imgPath" -ForegroundColor Red
        $stats.Failed++
        continue
    }
    
    if ($DryRun) {
        Write-Host "[DRY] Convert: $imgPath -> $([IO.Path]::GetFileName($webpPath))" -ForegroundColor DarkYellow
        $stats.ImagesConverted++
        continue
    }
    
    try {
        # Convert dengan cwebp
        $cwebpArgs = @(
            "-q", $Quality.ToString(),
            "-m", "4",
            "-sharp_yuv",
            "-mt",
            $fullPath,
            "-o", $webpPath
        )
        
        $process = Start-Process -FilePath "cwebp" -ArgumentList $cwebpArgs `
            -Wait -NoNewWindow -PassThru -RedirectStandardError "$env:TEMP\cwebp.log"
        
        if ($process.ExitCode -eq 0 -and (Test-Path $webpPath)) {
            $originalSize = (Get-Item $fullPath).Length
            $newSize = (Get-Item $webpPath).Length
            $saved = [math]::Round(($originalSize - $newSize) / 1KB, 1)
            
            Write-Host "OK: $([IO.Path]::GetFileName($webpPath)) - Saved ${saved}KB" -ForegroundColor Green
            $stats.ImagesConverted++
            
            # Hapus file asli (optional - comment baris ini jika mau keep)
            Remove-Item $fullPath -Force
        } else {
            Write-Host "FAIL: $imgPath" -ForegroundColor Red
            $stats.Failed++
        }
    }
    catch {
        Write-Host "ERROR: $imgPath - $_" -ForegroundColor Red
        $stats.Failed++
    }
}

# Step 3: Update semua referensi di markdown files
Write-Host "`n=== UPDATING MARKDOWN FILES ===" -ForegroundColor Cyan

foreach ($mdFile in $mdFiles) {
    $content = Get-Content $mdFile.FullName -Raw -Encoding UTF8
    $originalContent = $content
    
    # Replace .jpg, .jpeg, .png dengan .webp
    # Pattern yang lebih spesifik untuk frontmatter dan markdown
    $content = $content -replace '(\.(?:jpg|jpeg|png))(?=["''\)\s])', '.webp'
    $content = $content -replace '(\.(?:jpg|jpeg|png))(\?|\s|$)', '.webp$2'
    
    if ($content -ne $originalContent) {
        if ($DryRun) {
            $relPath = $mdFile.FullName.Substring((Resolve-Path "$PSScriptRoot\..").Path.Length + 1)
            Write-Host "[DRY] Update: $relPath" -ForegroundColor DarkYellow
            $stats.ReferencesUpdated++
        } else {
            Set-Content -Path $mdFile.FullName -Value $content -Encoding UTF8 -NoNewline
            $relPath = $mdFile.FullName.Substring((Resolve-Path "$PSScriptRoot\..").Path.Length + 1)
            Write-Host "OK: $relPath" -ForegroundColor Green
            $stats.ReferencesUpdated++
        }
    }
    
    $stats.FilesProcessed++
}

# Summary
Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "RINGKASAN" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Files processed     : $($stats.FilesProcessed)" -ForegroundColor Gray
Write-Host "Images converted    : $($stats.ImagesConverted)" -ForegroundColor Green
Write-Host "References updated  : $($stats.ReferencesUpdated)" -ForegroundColor Green
Write-Host "Failed              : $($stats.Failed)" -ForegroundColor $(if ($stats.Failed -gt 0) {"Red"} else {"Green"})
Write-Host "========================================" -ForegroundColor Cyan

if (-not $DryRun) {
    Write-Host "`n[INFO] File JPG/PNG asli telah dihapus!" -ForegroundColor Yellow
    Write-Host "Semua referensi di markdown sudah diupdate ke .webp" -ForegroundColor Cyan
}