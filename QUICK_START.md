# Quick Start Guide

## Prerequisites Check

Before running, ensure you have:
- ✅ Node.js 20.x installed
- ✅ PostgreSQL 15 installed and running
- ✅ Firebase account (for authentication)
- ✅ Cloudinary account (for image uploads)

## Step 1: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install --legacy-peer-deps
```

## Step 2: Database Setup

1. Create PostgreSQL database:
```sql
CREATE DATABASE company_db;
```

2. Run the SQL schema:
```bash
psql -U postgres -d company_db -f backend/database/company_db.sql
```

Or using pgAdmin:
- Connect to PostgreSQL
- Right-click on `company_db` > Query Tool
- Open `backend/database/company_db.sql` and execute

## Step 3: Configure Environment Variables

### Backend (.env)
Edit `backend/.env`:
- Update `DB_PASSWORD` with your PostgreSQL password
- Add Firebase Admin SDK credentials
- Add Cloudinary credentials
- Update `JWT_SECRET` (use a strong secret, min 32 characters)

### Frontend (.env)
Edit `frontend/.env`:
- Add Firebase Client SDK credentials (from Firebase Console)
- Add Cloudinary credentials

## Step 4: Start Servers

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173`

## Step 5: Access Application

Open browser and navigate to:
```
http://localhost:5173
```

## Troubleshooting

### Port Already in Use
- Backend: Change `PORT` in `backend/.env`
- Frontend: Change port in `frontend/vite.config.js`

### Database Connection Error
- Verify PostgreSQL is running
- Check database credentials in `backend/.env`
- Ensure database `company_db` exists

### Firebase Errors
- Verify Firebase credentials are correct
- Enable Email/Password and Phone authentication in Firebase Console

### Frontend Installation Issues
- Use `npm install --legacy-peer-deps` for React 19 compatibility

## Next Steps

1. Register a new user
2. Verify mobile number with OTP
3. Complete company profile registration
4. Test all features

For detailed setup, see `SETUP_GUIDE.md`

