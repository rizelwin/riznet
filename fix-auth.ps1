# update-auth-safe.ps1 - Safe Auto-Update Supabase Auth to Custom Auth
# DENGAN BACKUP & LOGGING

param(
    [switch]$DryRun = $false,  # Preview changes without saving
    [switch]$Restore = $false  # Restore from backup
)

$ErrorActionPreference = "Continue"
$backupDir = ".\auth-backup-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
$logFile = ".\auth-update-log.txt"

# Initialize log
"=== Auth Update Log - $(Get-Date) ===" | Out-File $logFile
"Mode: $(if ($DryRun) { 'DRY RUN' } elseif ($Restore) { 'RESTORE' } else { 'UPDATE' })" | Out-File $logFile -Append
"" | Out-File $logFile -Append

# ============================================
# RESTORE MODE
# ============================================
if ($Restore) {
    Write-Host "`n🔄 RESTORE MODE" -ForegroundColor Cyan
    
    $backups = Get-ChildItem -Directory -Filter "auth-backup-*" | Sort-Object Name -Descending
    if ($backups.Count -eq 0) {
        Write-Host "❌ No backups found!" -ForegroundColor Red
        exit 1
    }
    
    $latestBackup = $backups[0]
    Write-Host "📦 Restoring from: $($latestBackup.Name)" -ForegroundColor Yellow
    
    Get-ChildItem -Path $latestBackup.FullName -Recurse -File | ForEach-Object {
        $relativePath = $_.FullName.Substring($latestBackup.FullName.Length + 1)
        $targetPath = Join-Path "." $relativePath
        
        if (Test-Path $targetPath) {
            Copy-Item $_.FullName $targetPath -Force
            Write-Host "✓ Restored: $relativePath" -ForegroundColor Green
        }
    }
    
    Write-Host "`n✅ Restore complete!" -ForegroundColor Green
    exit 0
}

# ============================================
# BACKUP MODE
# ============================================
Write-Host "`n📦 Creating backup at: $backupDir" -ForegroundColor Cyan
New-Item -ItemType Directory -Path $backupDir -Force | Out-Null

# ============================================
# FILE LIST TO PROCESS
# ============================================
$targetFiles = @(
    # Auth Components
    "app\auth\_components\AuthForm.tsx",
    "app\auth\_components\LoginForm.tsx",
    "app\auth\_components\SignupForm.tsx",
    "app\auth\_components\SignupModal.tsx",
    "app\auth\_components\SocialButtons.tsx",
    "app\auth\components\UserMenu.tsx",
    "app\auth\forgot-password\ForgotPasswordClient.tsx",
    "app\auth\mobile-callback\page.tsx",
    "app\auth\verify\VerifyClient.tsx",
    "app\auth\verify-email\VerifyEmailClient.tsx",
    "app\forgot-password\page.tsx",
    
    # Dashboard Components
    "app\dashboard\admin\activity\ActivityLogClient.tsx",
    "app\dashboard\admin\settings\_components\admin\AuditLogs.tsx",
    "app\dashboard\admin\settings\_components\admin\TeamManagement.tsx",
    "app\dashboard\admin\settings\AdminSettingsClient.tsx",
    "components\dashboard\layout\Sidebar.tsx",
    "components\dashboard\layout\TopNav.tsx",
    
    # Comment Section
    "components\comment-section\hooks\useUser.ts",
    "components\comment-section\comment-section-wrapper.tsx",
    
    # Header & Navigation
    "components\header.tsx",
    "components\ReplyForm.tsx",
    
    # API Clients
    "lib\api\client.ts",
    "lib\api\edge-function.ts",
    "lib\api\interactions.ts",
    "lib\api\notifications.ts",
    "lib\api\services.ts",
    "lib\api\settings.ts",
    "lib\api\subscriptions.ts",
    
    # Hooks
    "hooks\useDeepLinkAuth.ts",
    "hooks\useSocialAuth.ts",
    "hooks\useUserInfo.ts",
    
    # Utilities
    "lib\auth\firebase-social.ts",
    "lib\auth\signout.ts",
    "lib\auth-helpers.ts",
    "lib\admin-guard.ts",
    "lib\admin.ts",
    "lib\rbac.ts",
    "lib\server\db.ts",
    
    # Other
    "components\AuthGuard.tsx",
    "app\api-docs\page.tsx"
)

# ============================================
# PROCESSING FUNCTION
# ============================================
function Update-AuthFile {
    param(
        [string]$FilePath,
        [switch]$DryRun
    )
    
    if (-not (Test-Path $FilePath)) {
        return @{ Status = "NOT_FOUND"; Changes = @() }
    }
    
    try {
        # Read file
        $content = [System.IO.File]::ReadAllText((Resolve-Path $FilePath).Path, [System.Text.Encoding]::UTF8)
        $originalContent = $content
        $changes = @()
        
        # ============================================
        # 1. REPLACE supabase.auth.getSession()
        # ============================================
        if ($content -match "supabase\.auth\.getSession\(\)") {
            # Pattern 1: const { data: { session } } = await supabase.auth.getSession();
            $content = $content -replace "const\s*\{\s*data\s*:\s*\{\s*session\s*\}\s*\}\s*=\s*await\s+supabase\.auth\.getSession\(\)\s*;?", "const token = getAuthToken();"
            
            # Pattern 2: let { data: { session } } = ...
            $content = $content -replace "let\s*\{\s*data\s*:\s*\{\s*session\s*\}\s*\}\s*=\s*await\s+supabase\.auth\.getSession\(\)\s*;?", "let token = getAuthToken();"
            
            # Pattern 3: { data: { session }, error } = await ...
            $content = $content -replace "const\s*\{\s*data\s*:\s*\{\s*session\s*\}\s*,\s*error\s*\}\s*=\s*await\s+supabase\.auth\.getSession\(\)\s*;?", "const token = getAuthToken(); const error = null;"
            
            $changes += "Replaced supabase.auth.getSession()"
        }
        
        # ============================================
        # 2. REPLACE supabase.auth.getUser()
        # ============================================
        if ($content -match "supabase\.auth\.getUser\(\)") {
            $content = $content -replace "const\s*\{\s*data\s*:\s*\{\s*user\s*\}\s*\}\s*=\s*await\s+supabase\.auth\.getUser\(\)\s*;?", "const user = getCurrentUser();"
            $content = $content -replace "let\s*\{\s*data\s*:\s*\{\s*user\s*\}\s*\}\s*=\s*await\s+supabase\.auth\.getUser\(\)\s*;?", "let user = getCurrentUser();"
            $content = $content -replace "const\s*\{\s*data\s*:\s*\{\s*user\s*\}\s*,\s*error\s*\}\s*=\s*await\s+supabase\.auth\.getUser\(\)\s*;?", "const user = getCurrentUser(); const error = user ? null : new Error('Not authenticated');"
            
            $changes += "Replaced supabase.auth.getUser()"
        }
        
        # ============================================
        # 3. REPLACE supabase.auth.signOut()
        # ============================================
        if ($content -match "supabase\.auth\.signOut\(\)") {
            $content = $content -replace "await\s+supabase\.auth\.signOut\(\)\s*;?", "await authService.logout();"
            $changes += "Replaced supabase.auth.signOut()"
        }
        
        # ============================================
        # 4. REPLACE supabase.auth.signInWithPassword()
        # ============================================
        if ($content -match "supabase\.auth\.signInWithPassword") {
            # This is more complex, skip for now - needs manual review
            $changes += "SKIPPED: supabase.auth.signInWithPassword (needs manual review)"
        }
        
        # ============================================
        # 5. REPLACE supabase.auth.signUp()
        # ============================================
        if ($content -match "supabase\.auth\.signUp") {
            $changes += "SKIPPED: supabase.auth.signUp (needs manual review)"
        }
        
        # ============================================
        # 6. REPLACE session?.access_token
        # ============================================
        if ($content -match "session\?\.access_token|session\.access_token") {
            $content = $content -replace "session\?\.access_token", "token"
            $content = $content -replace "session\.access_token", "token"
            $changes += "Replaced session.access_token"
        }
        
        # ============================================
        # 7. REPLACE user?.user_metadata
        # ============================================
        if ($content -match "user_metadata") {
            $content = $content -replace "user\?\.user_metadata\?\.full_name", "profile?.full_name"
            $content = $content -replace "user\?\.user_metadata\?\.name", "profile?.username"
            $content = $content -replace "user\?\.user_metadata\?\.avatar_url", "profile?.avatar_url"
            $content = $content -replace "user\.user_metadata\?\.full_name", "profile?.full_name"
            $content = $content -replace "user\.user_metadata\?\.name", "profile?.username"
            $content = $content -replace "user\.user_metadata\?\.avatar_url", "profile?.avatar_url"
            $changes += "Replaced user_metadata"
        }
        
        # ============================================
        # 8. ADD IMPORTS (SAFE METHOD - at top of file)
        # ============================================
        $needsGetAuthToken = ($content -match "getAuthToken\(\)") -and ($content -notmatch "import.*getAuthToken")
        $needsGetCurrentUser = ($content -match "getCurrentUser\(\)") -and ($content -notmatch "import.*getCurrentUser")
        $needsAuthService = ($content -match "authService\.") -and ($content -notmatch "import.*authService")
        
        $newImports = @()
        if ($needsGetAuthToken) { $newImports += "import { getAuthToken } from '@/lib/auth/utils/cookie.utils';" }
        if ($needsGetCurrentUser) { $newImports += "import { getCurrentUser } from '@/lib/auth/client-auth';" }
        if ($needsAuthService) { $newImports += "import { authService } from '@/lib/auth/services/auth-service';" }
        
        if ($newImports.Count -gt 0) {
            # Find the first 'use client' or first import
            $useClientMatch = [regex]::Match($content, "^'use client';", "Multiline")
            $firstImportMatch = [regex]::Match($content, "^import ", "Multiline")
            
            $insertPos = 0
            if ($useClientMatch.Success) {
                $insertPos = $useClientMatch.Index + $useClientMatch.Length
            } elseif ($firstImportMatch.Success) {
                $insertPos = $firstImportMatch.Index
            }
            
            $importString = "`n" + ($newImports -join "`n") + "`n"
            $content = $content.Substring(0, $insertPos) + $importString + $content.Substring($insertPos)
            
            $changes += "Added imports: $($newImports.Count)"
        }
        
        # ============================================
        # 9. SAVE IF CHANGED
        # ============================================
        if ($content -ne $originalContent) {
            if (-not $DryRun) {
                # Backup first
                $backupPath = Join-Path $backupDir $FilePath
                $backupSubDir = Split-Path $backupPath -Parent
                if (-not (Test-Path $backupSubDir)) {
                    New-Item -ItemType Directory -Path $backupSubDir -Force | Out-Null
                }
                Copy-Item $FilePath $backupPath -Force
                
                # Save changes
                [System.IO.File]::WriteAllText((Resolve-Path $FilePath).Path, $content, [System.Text.Encoding]::UTF8)
            }
            
            return @{ Status = "UPDATED"; Changes = $changes }
        } else {
            return @{ Status = "NO_CHANGES"; Changes = @() }
        }
    }
    catch {
        return @{ Status = "ERROR"; Changes = @(); Error = $_.Exception.Message }
    }
}

# ============================================
# MAIN PROCESSING
# ============================================
Write-Host "`n🔍 Processing $($targetFiles.Count) files..." -ForegroundColor Cyan
if ($DryRun) {
    Write-Host "⚠️  DRY RUN MODE - No files will be changed" -ForegroundColor Yellow
}

$updated = 0
$noChanges = 0
$notFound = 0
$errors = 0
$summary = @()

foreach ($file in $targetFiles) {
    $result = Update-AuthFile -FilePath $file -DryRun:$DryRun
    
    switch ($result.Status) {
        "UPDATED" {
            Write-Host "✓ Updated: $file" -ForegroundColor Green
            foreach ($change in $result.Changes) {
                Write-Host "  → $change" -ForegroundColor DarkGray
            }
            $summary += "UPDATED: $file | $($result.Changes -join '; ')"
            $updated++
        }
        "NO_CHANGES" {
            Write-Host "○ No changes: $file" -ForegroundColor Gray
            $noChanges++
        }
        "NOT_FOUND" {
            Write-Host "✗ Not found: $file" -ForegroundColor Yellow
            $notFound++
        }
        "ERROR" {
            Write-Host "✗ ERROR: $file - $($result.Error)" -ForegroundColor Red
            $summary += "ERROR: $file | $($result.Error)"
            $errors++
        }
    }
}

# ============================================
# SUMMARY
# ============================================
Write-Host "`n=====================================" -ForegroundColor Cyan
Write-Host "📊 SUMMARY" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "✓ Updated:    $updated" -ForegroundColor Green
Write-Host "○ No changes: $noChanges" -ForegroundColor Gray
Write-Host "✗ Not found:  $notFound" -ForegroundColor Yellow
Write-Host "✗ Errors:     $errors" -ForegroundColor $(if ($errors -gt 0) { "Red" } else { "Green" })
Write-Host "=====================================" -ForegroundColor Cyan

if ($DryRun) {
    Write-Host "`n⚠️  DRY RUN COMPLETE - No files were changed" -ForegroundColor Yellow
    Write-Host "To apply changes, run without -DryRun flag" -ForegroundColor Yellow
} else {
    Write-Host "`n✅ Update complete!" -ForegroundColor Green
    Write-Host "📦 Backup saved to: $backupDir" -ForegroundColor Cyan
    Write-Host "`nTo restore if something goes wrong:" -ForegroundColor Yellow
    Write-Host "  .\update-auth-safe.ps1 -Restore" -ForegroundColor White
}

# Save summary to log
$summary | Out-File $logFile -Append
"`n=== Summary ===" | Out-File $logFile -Append
"Updated: $updated" | Out-File $logFile -Append
"No changes: $noChanges" | Out-File $logFile -Append
"Not found: $notFound" | Out-File $logFile -Append
"Errors: $errors" | Out-File $logFile -Append

Write-Host "`n📝 Log saved to: $logFile" -ForegroundColor Cyan