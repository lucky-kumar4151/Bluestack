# Debugging 500 Internal Server Error

## Error Location
`POST http://localhost:5000/api/auth/register 500 (Internal Server Error)`

## Possible Causes

### 1. Database Connection Issue
- **Check**: Is PostgreSQL running?
- **Check**: Are database credentials correct in `backend/.env`?
- **Check**: Does the `company_db` database exist?

### 2. Firebase Not Configured
- **Check**: Are Firebase credentials set in `backend/.env`?
- **Check**: Backend console should show "Firebase Admin initialized successfully"
- **If not configured**: Registration will still work (user created in DB), but Firebase features won't work

### 3. Database Schema Missing
- **Check**: Has the database schema been imported?
- **Run**: `psql -U postgres -d company_db -f backend/database/company_db.sql`

### 4. Missing Environment Variables
- **Check**: All required variables in `backend/.env`:
  - `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`
  - `JWT_SECRET`
  - `FIREBASE_PROJECT_ID`, `FIREBASE_PRIVATE_KEY`, `FIREBASE_CLIENT_EMAIL` (optional but recommended)

## How to Debug

### Step 1: Check Backend Console
Look at the backend server console output. You should see detailed error logs now:
```
Registration error: {
  message: '...',
  status: ...,
  code: '...',
  stack: '...'
}
```

### Step 2: Check Database Connection
```sql
-- Connect to PostgreSQL and test
psql -U postgres -d company_db
SELECT NOW();
```

### Step 3: Test Database Tables
```sql
-- Check if tables exist
\dt

-- Should show:
-- users
-- company_profile
```

### Step 4: Check Backend Logs
The backend now logs detailed errors. Look for:
- Database connection errors
- Firebase initialization errors
- SQL errors
- Validation errors

## Common Fixes

### Fix 1: Database Not Running
```powershell
# Start PostgreSQL service (Windows)
net start postgresql-x64-15
```

### Fix 2: Database Doesn't Exist
```sql
CREATE DATABASE company_db;
```

### Fix 3: Import Schema
```powershell
psql -U postgres -d company_db -f backend\database\company_db.sql
```

### Fix 4: Check .env File
Make sure `backend/.env` exists and has correct values (not placeholders).

## Next Steps

1. **Check backend console** for the detailed error message
2. **Share the error message** from the backend console
3. **Check database connection** - can you connect to PostgreSQL?
4. **Verify .env file** - are all values set correctly?

The improved error logging will now show exactly what's failing.

