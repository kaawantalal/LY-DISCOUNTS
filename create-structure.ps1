# Create complete repository structure
Write-Host "Creating repository structure..." -ForegroundColor Green

# Create directories
$dirs = @(
    "apps/mobile/src",
    "apps/web-admin/src/app", 
    "apps/web-merchant/src/app",
    "packages/api-client/src",
    "packages/ui/src",
    "infra/terraform",
    "infra/k8s",
    ".github/workflows",
    "docs"
)

foreach ($dir in $dirs) {
    New-Item -ItemType Directory -Path $dir -Force | Out-Null
    Write-Host "Created: $dir"
}

Write-Host "Structure created!" -ForegroundColor Green

