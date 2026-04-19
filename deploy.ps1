# deploy.ps1
# Bulk Email Verifier - GitHub Pages Deployment Script
# BEFORE RUNNING:
#   1. Set $githubUser and $token below with your actual values
#   2. Run in PowerShell:
#        Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
#        .\deploy.ps1

param(
    [string]$githubUser = "haseemajaz",
    [string]$token = "YOUR_GITHUB_TOKEN",
    [string]$repoName   = "bulk-email-verifier",
    [string]$description= "Client-side bulk email verifier - format, MX, disposable and role checks"
)

$ErrorActionPreference = "Stop"

# Validate inputs
if ($githubUser -eq "YOUR_GITHUB_USERNAME" -or $token -eq "YOUR_GITHUB_TOKEN") {
    Write-Host ""
    Write-Host "ERROR: Please edit deploy.ps1 and set your GitHub username and token." -ForegroundColor Red
    Write-Host ""
    Write-Host "  githubUser = your-actual-username"
    Write-Host "  token      = ghp_yourActualToken"
    Write-Host ""
    Write-Host "Get a token at: https://github.com/settings/tokens (needs repo scope)"
    exit 1
}

# Check Git is installed
try {
    $gitVersion = git --version 2>&1
    Write-Host "Git found: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host ""
    Write-Host "ERROR: Git is not installed." -ForegroundColor Red
    Write-Host "Download from: https://git-scm.com/download/win"
    exit 1
}

Write-Host ""
Write-Host "==================================================================" -ForegroundColor Cyan
Write-Host "  Bulk Email Verifier - GitHub Pages Deployment" -ForegroundColor Cyan
Write-Host "==================================================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Init git
Write-Host "[1/5] Initialising git repository..." -ForegroundColor Yellow

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptDir

if (-not (Test-Path ".git")) {
    git init
    Write-Host "      Git initialised." -ForegroundColor Green
} else {
    Write-Host "      Git already initialised." -ForegroundColor Green
}

git add .
git commit -m "Initial commit: bulk email verifier app" 2>&1 | Out-Null
Write-Host "      Files committed." -ForegroundColor Green

# Step 2: Create GitHub repo
Write-Host ""
Write-Host "[2/5] Creating GitHub repository '$repoName'..." -ForegroundColor Yellow

$headers = @{
    Authorization = "Bearer $token"
    Accept        = "application/vnd.github+json"
    "X-GitHub-Api-Version" = "2022-11-28"
}

$body = @{
    name        = $repoName
    description = $description
    private     = $false
    auto_init   = $false
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod `
        -Uri         "https://api.github.com/user/repos" `
        -Method      POST `
        -Headers     $headers `
        -Body        $body `
        -ContentType "application/json"
    Write-Host "      Repository created: $($response.html_url)" -ForegroundColor Green
} catch {
    $statusCode = $_.Exception.Response.StatusCode.value__
    if ($statusCode -eq 422) {
        Write-Host "      Repository already exists - continuing." -ForegroundColor Yellow
    } else {
        Write-Host "      ERROR creating repo: $_" -ForegroundColor Red
        exit 1
    }
}

# Step 3: Push to GitHub
Write-Host ""
Write-Host "[3/5] Pushing files to GitHub..." -ForegroundColor Yellow

$remoteUrl = "https://${token}@github.com/${githubUser}/${repoName}.git"

git remote remove origin 2>&1 | Out-Null
git remote add origin $remoteUrl
git branch -M main
git push -u origin main --force

Write-Host "      Files pushed to main branch." -ForegroundColor Green

# Step 4: Enable GitHub Pages
Write-Host ""
Write-Host "[4/5] Enabling GitHub Pages..." -ForegroundColor Yellow

$pagesBody = @{
    source = @{
        branch = "main"
        path   = "/"
    }
} | ConvertTo-Json

try {
    Invoke-RestMethod `
        -Uri         "https://api.github.com/repos/${githubUser}/${repoName}/pages" `
        -Method      POST `
        -Headers     $headers `
        -Body        $pagesBody `
        -ContentType "application/json" | Out-Null
    Write-Host "      GitHub Pages enabled." -ForegroundColor Green
} catch {
    $statusCode = $_.Exception.Response.StatusCode.value__
    if ($statusCode -eq 409) {
        Write-Host "      GitHub Pages already enabled." -ForegroundColor Yellow
    } else {
        Write-Host "      Could not auto-enable Pages. Enable manually in repo Settings." -ForegroundColor Yellow
    }
}

# Step 5: Done
Write-Host ""
Write-Host "[5/5] Done!" -ForegroundColor Green
Write-Host ""
Write-Host "==================================================================" -ForegroundColor Cyan
Write-Host "  Repository : https://github.com/${githubUser}/${repoName}" -ForegroundColor White
Write-Host "  Live site  : https://${githubUser}.github.io/${repoName}" -ForegroundColor Green
Write-Host ""
Write-Host "  Note: GitHub Pages may take up to 60 seconds to go live." -ForegroundColor Yellow
Write-Host "==================================================================" -ForegroundColor Cyan
Write-Host ""
