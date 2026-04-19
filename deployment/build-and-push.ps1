# =============================================================
# PowerShell version of Build & Push for Windows users
# =============================================================
# Usage: .\build-and-push.ps1 -DockerHubUser "your_username"
# =============================================================

param(
    [Parameter(Mandatory=$true)]
    [string]$DockerHubUser
)

$ProjectRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
if (-not $ProjectRoot) { $ProjectRoot = Split-Path -Parent (Get-Location) }
$DeployDir = Split-Path -Parent $PSScriptRoot
if (-not $DeployDir) { $DeployDir = Get-Location }

# Re-resolve from script location
$ProjectRoot = "$(Split-Path -Parent $PSScriptRoot)\.."
$DeployDir = Split-Path -Parent $PSScriptRoot

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "  Netflix Clone — Docker Hub Build & Push" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "Docker Hub User: $DockerHubUser"
Write-Host ""

# --- Step 1: Login ---
Write-Host "Step 1: Logging in to Docker Hub..." -ForegroundColor Yellow
docker login
if ($LASTEXITCODE -ne 0) { Write-Host "Login failed!" -ForegroundColor Red; exit 1 }

# --- Step 2: Build Backend ---
Write-Host "`nStep 2: Building Backend image..." -ForegroundColor Yellow
docker build `
    -f "$ProjectRoot\netflix-clone\backend\Dockerfile" `
    --target production `
    -t "${DockerHubUser}/netflix-backend:latest" `
    "$ProjectRoot\netflix-clone\backend"
if ($LASTEXITCODE -ne 0) { Write-Host "Backend build failed!" -ForegroundColor Red; exit 1 }
Write-Host "Backend image built!" -ForegroundColor Green

# --- Step 3: Build Frontend ---
Write-Host "`nStep 3: Building Frontend image..." -ForegroundColor Yellow
# Copy production nginx config
Copy-Item "$DeployDir\vm1-frontend\nginx.conf" "$ProjectRoot\netflix-clone\frontend\nginx.prod.conf" -Force

docker build `
    -f "$DeployDir\vm1-frontend\Dockerfile.prod" `
    -t "${DockerHubUser}/netflix-frontend:latest" `
    "$ProjectRoot\netflix-clone\frontend"

# Cleanup
Remove-Item "$ProjectRoot\netflix-clone\frontend\nginx.prod.conf" -Force -ErrorAction SilentlyContinue
if ($LASTEXITCODE -ne 0) { Write-Host "Frontend build failed!" -ForegroundColor Red; exit 1 }
Write-Host "Frontend image built!" -ForegroundColor Green

# --- Step 4: Push ---
Write-Host "`nStep 4: Pushing Backend image..." -ForegroundColor Yellow
docker push "${DockerHubUser}/netflix-backend:latest"

Write-Host "`nStep 5: Pushing Frontend image..." -ForegroundColor Yellow
docker push "${DockerHubUser}/netflix-frontend:latest"

# --- Summary ---
Write-Host "`n=============================================" -ForegroundColor Green
Write-Host "  All images pushed successfully!" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green
Write-Host "Images:"
Write-Host "  -> ${DockerHubUser}/netflix-backend:latest"
Write-Host "  -> ${DockerHubUser}/netflix-frontend:latest"
Write-Host ""
Write-Host "Next steps:"
Write-Host "  1. Update deployment/.env.prod"
Write-Host "  2. Update deployment/ansible/inventory.ini"
Write-Host "  3. ansible-playbook -i inventory.ini 01-install-docker.yml"
Write-Host "  4. ansible-playbook -i inventory.ini 02-deploy.yml"
