# LY Discounts - PowerShell Startup Script
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "    LY DISCOUNTS - LOCALHOST STARTUP" -ForegroundColor Yellow
Write-Host "    Libya's Premier Discount Platform" -ForegroundColor Yellow  
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# Set the project directory
$ProjectDir = "C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts"

Write-Host "Navigating to project directory..." -ForegroundColor Green
Set-Location $ProjectDir

Write-Host "Current directory: $PWD" -ForegroundColor Gray
Write-Host ""

# Check if we're in the right place
if (!(Test-Path "package.json")) {
    Write-Host "ERROR: package.json not found in current directory!" -ForegroundColor Red
    Write-Host "Current directory: $PWD" -ForegroundColor Red
    Write-Host "Expected directory: $ProjectDir" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✓ Found package.json - we're in the right place!" -ForegroundColor Green
Write-Host ""

# Kill any existing Node processes on our ports
Write-Host "Checking for existing services on ports 3002, 3003, 19006..." -ForegroundColor Yellow
$ports = @(3002, 3003, 19006)
foreach ($port in $ports) {
    $process = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
    if ($process) {
        Write-Host "Found service on port $port, attempting to stop..." -ForegroundColor Yellow
        $pid = $process.OwningProcess
        Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
    }
}

Write-Host "Starting services..." -ForegroundColor Green
Write-Host ""

# Start Web Admin
Write-Host "1/3 Starting Web Admin Portal (port 3002)..." -ForegroundColor Cyan
$webAdminPath = Join-Path $ProjectDir "apps\web-admin"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$webAdminPath'; Write-Host 'Starting Web Admin on port 3002...' -ForegroundColor Green; pnpm run dev"

Start-Sleep 3

# Start Web Merchant  
Write-Host "2/3 Starting Web Merchant Portal (port 3003)..." -ForegroundColor Cyan
$webMerchantPath = Join-Path $ProjectDir "apps\web-merchant"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$webMerchantPath'; Write-Host 'Starting Web Merchant on port 3003...' -ForegroundColor Green; pnpm run dev"

Start-Sleep 3

# Start Mobile App
Write-Host "3/3 Starting Mobile App (port 19006)..." -ForegroundColor Cyan  
$mobilePath = Join-Path $ProjectDir "apps\mobile"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$mobilePath'; Write-Host 'Starting Mobile App on port 19006...' -ForegroundColor Green; pnpm start"

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "SERVICES STARTING..." -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "You should see 3 new PowerShell windows opening." -ForegroundColor Green
Write-Host "Wait 30-60 seconds for services to fully load." -ForegroundColor Green
Write-Host ""
Write-Host "Then open these URLs in your browser:" -ForegroundColor White
Write-Host ""
Write-Host "  Web Admin Portal:    http://localhost:3002" -ForegroundColor Green
Write-Host "  Web Merchant Portal: http://localhost:3003" -ForegroundColor Green
Write-Host "  Mobile App (Expo):   http://localhost:19006" -ForegroundColor Green
Write-Host ""
Write-Host "Test Login for any service:" -ForegroundColor White
Write-Host "  Phone: +218921234567" -ForegroundColor Yellow
Write-Host "  OTP:   123456" -ForegroundColor Yellow
Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan

# Wait and then open browser tabs
Write-Host "Opening browser tabs in 15 seconds..." -ForegroundColor Yellow
Start-Sleep 15

Start-Process "http://localhost:3002"
Start-Sleep 2
Start-Process "http://localhost:3003"
Start-Sleep 2  
Start-Process "http://localhost:19006"

Write-Host ""
Write-Host "Browser tabs opened!" -ForegroundColor Green
Write-Host "Wait for the services to fully load before testing." -ForegroundColor Yellow
Write-Host ""
Read-Host "Press Enter to continue"
