# Frontend Startup Script
Write-Host "Starting Frontend Server..." -ForegroundColor Green
cd frontend
if (-not (Test-Path ".env")) {
    Write-Host "Warning: .env file not found!" -ForegroundColor Yellow
    Write-Host "Please create frontend/.env file with your configuration." -ForegroundColor Yellow
    Write-Host "See frontend/.env.example for reference." -ForegroundColor Yellow
}
npm run dev

