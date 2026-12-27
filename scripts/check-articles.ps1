# scripts/check-articles.ps1
$articlesDir = "content/articles"
$files = Get-ChildItem $articlesDir -Filter *.md

Write-Host " Memeriksa $($files.Count) file markdown..." -ForegroundColor Cyan
Write-Host ""

$issues = @()
$validCount = 0

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $hasIssue = $false
    $issueList = @()
    
    # Cek frontmatter
    if ($content -notmatch "^---\s*\r?\n") {
        $issueList += "❌ Tidak ada frontmatter (---)"
        $hasIssue = $true
    } else {
        # Extract frontmatter
        $fmMatch = [regex]::Match($content, "^---\s*\r?\n([\s\S]*?)\r?\n---")
        if ($fmMatch.Success) {
            $fm = $fmMatch.Groups[1].Value
            
            # Cek field wajib
            if ($fm -notmatch "title:\s*\S") {
                $issueList += "❌ Field 'title' kosong atau tidak ada"
                $hasIssue = $true
            }
            
            if ($fm -notmatch "date:\s*\S") {
                $issueList += "❌ Field 'date' kosong atau tidak ada"
                $hasIssue = $true
            }
            
            # Cek format date
            if ($fm -match "date:\s*([^\r\n]+)") {
                $dateStr = $matches[1].Trim()
                try {
                    $date = [DateTime]::Parse($dateStr)
                } catch {
                    $issueList += "❌ Format date tidak valid: $dateStr"
                    $hasIssue = $true
                }
            }
        }
    }
    
    if ($hasIssue) {
        $issues += [PSCustomObject]@{
            File = $file.Name
            Issues = $issueList
        }
    } else {
        $validCount++
    }
}

# Tampilkan hasil
if ($issues.Count -eq 0) {
    Write-Host " Semua file valid!" -ForegroundColor Green
} else {
    Write-Host "  Ditemukan $($issues.Count) file bermasalah:" -ForegroundColor Yellow
    Write-Host ""
    
    foreach ($issue in $issues) {
        Write-Host " $($issue.File)" -ForegroundColor Red
        foreach ($msg in $issue.Issues) {
            Write-Host "   $msg" -ForegroundColor Yellow
        }
        Write-Host ""
    }
}

Write-Host ""
Write-Host "📊 Summary:" -ForegroundColor Cyan
Write-Host "   Valid: $validCount" -ForegroundColor Green
Write-Host "   Error: $($issues.Count)" -ForegroundColor Red