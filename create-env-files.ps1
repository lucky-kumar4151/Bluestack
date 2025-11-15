# Script to create .env files with default values
Write-Host "Creating environment files..." -ForegroundColor Green

# Backend .env
$backendEnv = @"
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_db
DB_USER=postgres
DB_PASSWORD=postgres

# JWT Configuration
JWT_SECRET=bluestock_super_secret_jwt_key_change_in_production_min_32_characters_long_please
JWT_EXPIRES_IN=90d

# Firebase Configuration (Update with your credentials)
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your_firebase_client_email@project-id.iam.gserviceaccount.com

# Cloudinary Configuration (Update with your credentials)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
"@

$backendEnv | Out-File -FilePath "backend\.env" -Encoding utf8
Write-Host "Created backend/.env" -ForegroundColor Yellow

# Frontend .env
$frontendEnv = @"
VITE_API_BASE_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset_name
"@

$frontendEnv | Out-File -FilePath "frontend\.env" -Encoding utf8
Write-Host "Created frontend/.env" -ForegroundColor Yellow

Write-Host "`nEnvironment files created!" -ForegroundColor Green
Write-Host "Please update the .env files with your actual credentials:" -ForegroundColor Yellow
Write-Host "  - Firebase credentials (from Firebase Console)" -ForegroundColor Yellow
Write-Host "  - Cloudinary credentials (from Cloudinary Dashboard)" -ForegroundColor Yellow
Write-Host "  - Database password (your PostgreSQL password)" -ForegroundColor Yellow

