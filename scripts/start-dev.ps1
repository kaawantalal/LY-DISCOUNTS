# LY Discounts Development Startup Script (PowerShell)
Write-Host "🚀 Starting LY Discounts Development Environment..." -ForegroundColor Green

# Check if .env exists
if (-not (Test-Path ".env")) {
    Write-Host "⚠️  .env file not found. Creating from template..." -ForegroundColor Yellow
    Copy-Item "env.example" ".env"
    Write-Host "✅ Created .env file from template" -ForegroundColor Green
    Write-Host "📝 Please update the .env file with your actual configuration values" -ForegroundColor Cyan
}

# Install dependencies if needed
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Blue
    pnpm install
}

# Start the API server
Write-Host "🔧 Starting API server on port 3001..." -ForegroundColor Blue
Set-Location "apps/api"
Start-Process -NoNewWindow -FilePath "pnpm" -ArgumentList "dev"

# Wait a moment for API to start
Start-Sleep -Seconds 3

# Check if API is running
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3001/api/v1/health" -TimeoutSec 5 -ErrorAction Stop
    Write-Host "✅ API server is running on http://localhost:3001" -ForegroundColor Green
} catch {
    Write-Host "❌ API server failed to start. Check the logs above." -ForegroundColor Red
    Write-Host "💡 Make sure to run: pnpm install && pnpm dev" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "🎉 Development environment is ready!" -ForegroundColor Green
Write-Host "📱 Mobile app should connect to: http://localhost:3001" -ForegroundColor Cyan
Write-Host "🌐 API server running on: http://localhost:3001" -ForegroundColor Cyan
Write-Host "📚 API docs available at: http://localhost:3001/api/docs (when enabled)" -ForegroundColor Cyan
Write-Host ""
Write-Host "To stop the servers, press Ctrl+C" -ForegroundColor Yellow
