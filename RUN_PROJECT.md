# How to Run the Project

## Quick Setup Steps

### 1. Install Dependencies

**Backend:**
```powershell
cd backend
npm install
```

**Frontend:**
```powershell
cd frontend
npm install --legacy-peer-deps
```

### 2. Set Up Database

1. Make sure PostgreSQL is running
2. Create the database:
```sql
CREATE DATABASE company_db;
```

3. Import the schema:
```powershell
psql -U postgres -d company_db -f backend\database\company_db.sql
```

Or use pgAdmin to run the SQL file.

### 3. Create Environment Files

**Create `backend/.env`:**
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long
JWT_EXPIRES_IN=90d
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your_firebase_client_email@project-id.iam.gserviceaccount.com
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
FRONTEND_URL=http://localhost:5173
```

**Create `frontend/.env`:**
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

### 4. Start the Servers

**Option 1: Using PowerShell Scripts**

Open two separate PowerShell terminals:

**Terminal 1 - Backend:**
```powershell
.\start-backend.ps1
```

**Terminal 2 - Frontend:**
```powershell
.\start-frontend.ps1
```

**Option 2: Manual Start**

**Terminal 1 - Backend:**
```powershell
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev
```

### 5. Access the Application

Open your browser and go to:
```
http://localhost:5173
```

## Important Notes

1. **Database**: Make sure PostgreSQL is running and the database is created before starting the backend.

2. **Firebase Setup**: 
   - Go to Firebase Console
   - Enable Email/Password authentication
   - Enable Phone authentication
   - Get credentials from Project Settings

3. **Cloudinary Setup**:
   - Create an account at cloudinary.com
   - Get your cloud name, API key, and API secret
   - Create an unsigned upload preset for frontend uploads

4. **If you see errors**:
   - Check that all environment variables are set correctly
   - Verify database connection
   - Check that ports 5000 and 5173 are not in use

## Testing the Application

1. Register a new user
2. Verify mobile number with OTP (Firebase will send OTP)
3. Login with your credentials
4. Complete company profile registration
5. Upload logo and banner images
6. Edit profile in Settings

## Troubleshooting

### Backend won't start
- Check database connection in `.env`
- Verify PostgreSQL is running
- Check if port 5000 is available

### Frontend won't start
- Make sure backend is running first
- Check if port 5173 is available
- Verify all environment variables are set

### Database errors
- Ensure PostgreSQL is installed and running
- Verify database `company_db` exists
- Check database credentials in `.env`

### Firebase errors
- Verify Firebase credentials are correct
- Enable required authentication methods in Firebase Console
- Check Firebase project settings

