# Backend Startup Script
Write-Host "Starting Backend Server..." -ForegroundColor Green
cd backend
if (-not (Test-Path ".env")) {
    Write-Host "Warning: .env file not found!" -ForegroundColor Yellow
    Write-Host "Please create backend/.env file with your configuration." -ForegroundColor Yellow
    Write-Host "See backend/.env.example for reference." -ForegroundColor Yellow
}
npm run dev

