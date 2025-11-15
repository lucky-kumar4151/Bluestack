# Setup Guide

This guide will help you set up the Company Registration & Verification Module from scratch.

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js 20.x (LTS)** - [Download](https://nodejs.org/)
2. **PostgreSQL 15** - [Download](https://www.postgresql.org/download/)
3. **Git** - [Download](https://git-scm.com/downloads)

## Step 1: Clone or Extract the Project

If you have the project files, navigate to the project directory:
```bash
cd Bluestok
```

## Step 2: Database Setup

### 2.1 Create PostgreSQL Database

1. Open PostgreSQL command line or pgAdmin
2. Create a new database:
```sql
CREATE DATABASE company_db;
```

### 2.2 Import Database Schema

Run the SQL file to create tables:
```bash
psql -U postgres -d company_db -f backend/database/company_db.sql
```

Or using pgAdmin:
- Right-click on `company_db` database
- Select "Query Tool"
- Open and execute `backend/database/company_db.sql`

## Step 3: Firebase Setup

### 3.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable "Email/Password"
   - Enable "Phone" (for SMS OTP)

### 3.2 Get Firebase Credentials

**For Frontend (Client SDK):**
1. Go to Project Settings > General
2. Scroll to "Your apps"
3. Click Web icon (`</>`)
4. Register app and copy the config object

**For Backend (Admin SDK):**
1. Go to Project Settings > Service Accounts
2. Click "Generate new private key"
3. Download the JSON file
4. Copy the values:
   - `project_id`
   - `private_key`
   - `client_email`

## Step 4: Cloudinary Setup

1. Go to [Cloudinary](https://cloudinary.com/) and sign up/login
2. Go to Dashboard
3. Copy:
   - Cloud Name
   - API Key
   - API Secret

### 4.1 Create Upload Preset (for Frontend)

1. Go to Settings > Upload
2. Click "Add upload preset"
3. Set:
   - Preset name: `company_uploads` (or any name)
   - Signing mode: Unsigned (for frontend uploads)
4. Save

## Step 5: Backend Setup

### 5.1 Install Dependencies

```bash
cd backend
npm install
```

### 5.2 Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` with your values:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long
JWT_EXPIRES_IN=90d

# Firebase Configuration (from Service Account JSON)
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your_firebase_client_email@project-id.iam.gserviceaccount.com

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

**Important Notes:**
- Replace `your_postgres_password` with your actual PostgreSQL password
- Generate a strong JWT_SECRET (at least 32 characters)
- For FIREBASE_PRIVATE_KEY, keep the newlines (`\n`) in the string
- Replace all placeholder values with your actual credentials

### 5.3 Start Backend Server

```bash
npm run dev
```

The backend should start on `http://localhost:5000`

## Step 6: Frontend Setup

### 6.1 Install Dependencies

Open a new terminal:
```bash
cd frontend
npm install
```

### 6.2 Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` with your values:
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset_name
```

**Important Notes:**
- Get Firebase values from Firebase Console > Project Settings > General > Your apps
- Use the upload preset name you created in Cloudinary

### 6.3 Start Frontend Development Server

```bash
npm run dev
```

The frontend should start on `http://localhost:5173`

## Step 7: Verify Installation

1. Open browser and go to `http://localhost:5173`
2. You should see the login page
3. Try registering a new user:
   - Click "Register"
   - Fill in the form
   - Complete mobile OTP verification
4. After registration, login and complete company profile

## Troubleshooting

### Database Connection Issues

- Verify PostgreSQL is running: `pg_isready`
- Check database credentials in `.env`
- Ensure database `company_db` exists

### Firebase Issues

- Verify Firebase credentials are correct
- Check Firebase Authentication is enabled
- For SMS OTP, ensure Phone authentication is enabled in Firebase Console

### Cloudinary Issues

- Verify Cloudinary credentials
- Check upload preset is set to "Unsigned" for frontend uploads
- Ensure CORS is configured in Cloudinary settings

### Port Already in Use

If port 5000 or 5173 is already in use:
- Backend: Change `PORT` in `backend/.env`
- Frontend: Change port in `frontend/vite.config.js`

### Module Not Found Errors

- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Ensure you're using Node.js 20.x

## Next Steps

- Review `README.md` for project overview
- Check `API_DOCUMENTATION.md` for API details
- Run tests: `npm test` (in both frontend and backend)

## Support

For issues or questions, refer to:
- Project documentation
- API documentation
- Firebase documentation
- Cloudinary documentation

