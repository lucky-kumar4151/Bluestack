# Database Setup Script
Write-Host "Setting up database..." -ForegroundColor Green

$dbName = "company_db"
$envFile = "backend\.env"

# Check if .env exists
if (Test-Path $envFile) {
    Write-Host "Found .env file" -ForegroundColor Yellow
    
    # Read current DB name
    $currentDb = (Get-Content $envFile | Select-String -Pattern "^DB_NAME=").ToString().Split("=")[1]
    Write-Host "Current database name in .env: $currentDb" -ForegroundColor Yellow
    
    if ($currentDb -ne $dbName) {
        Write-Host "Updating DB_NAME to $dbName..." -ForegroundColor Yellow
        (Get-Content $envFile) -replace "^DB_NAME=.*", "DB_NAME=$dbName" | Set-Content $envFile
        Write-Host "✅ Updated .env file" -ForegroundColor Green
    }
} else {
    Write-Host "⚠️ .env file not found" -ForegroundColor Red
}

Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "1. Create database (in PostgreSQL):" -ForegroundColor White
Write-Host "   CREATE DATABASE company_db;" -ForegroundColor Gray
Write-Host "`n2. Import schema:" -ForegroundColor White
Write-Host "   psql -U postgres -d company_db -f backend\database\company_db.sql" -ForegroundColor Gray
Write-Host "`n3. Restart backend server" -ForegroundColor White

