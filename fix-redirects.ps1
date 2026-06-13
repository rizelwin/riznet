# ============================================
# Fix All /post-login Redirects to /dashboard
# ============================================

$ErrorActionPreference = "Stop"
Write-Host "🔧 Fixing all /post-login redirects..." -ForegroundColor Cyan
Write-Host ""

# List semua file yang perlu dicek
$files = @(
    "app/login/LoginFormWrapper.tsx",
    "app/login/_components/RizNetLoginWrapper.tsx",
    "app/login/_components/AuthForm.tsx",
    "app/login/_components/SocialButtons.tsx",
    "app/signup/_components/SocialButtons.tsx",
    "app/signup/_components/SignupForm.tsx",
    "app/auth/callback/route.ts"
)

$totalUpdated = 0

foreach ($file in $files) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw -Encoding UTF8
        
        # Replace /post-login with /dashboard
        $newContent = $content -replace '"/post-login"', '"/dashboard"'
        $newContent = $newContent -replace "'/post-login'", "'/dashboard'"
        $newContent = $newContent -replace "next=/post-login", "next=/dashboard"
        
        if ($content -ne $newContent) {
            Set-Content -Path $file -Value $newContent -Encoding UTF8 -NoNewline
            Write-Host "  ✅ Updated: $file" -ForegroundColor Green
            $totalUpdated++
        } else {
            Write-Host "  ⏭️  No changes needed: $file" -ForegroundColor Gray
        }
    } else {
        Write-Host "  ❌ File not found: $file" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
if ($totalUpdated -gt 0) {
    Write-Host "✅ Fixed $totalUpdated file(s) successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 Next steps:" -ForegroundColor Yellow
    Write-Host "  1. Restart server: pnpm dev" -ForegroundColor White
    Write-Host "  2. Test login flow" -ForegroundColor White
} else {
    Write-Host "⚠️  No files were updated" -ForegroundColor Yellow
}
Write-Host "========================================" -ForegroundColor Cyan