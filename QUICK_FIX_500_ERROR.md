# Quick Fix for 500 Error

## Issue
The database name in your `.env` file is `bluestack` but the code expects `company_db` (or uses the value from .env).

## Solution

### Option 1: Update Database Name in .env (Recommended)
Edit `backend/.env` and change:
```env
DB_NAME=bluestack
```
to:
```env
DB_NAME=company_db
```

Then create the database:
```sql
CREATE DATABASE company_db;
```

### Option 2: Use Existing Database
If you want to use `bluestack` database, make sure:
1. The database exists
2. The schema is imported into it

## Steps to Fix

### 1. Check Database Exists
```sql
-- Connect to PostgreSQL
psql -U postgres

-- List databases
\l

-- Check if company_db or bluestack exists
```

### 2. Create Database (if needed)
```sql
CREATE DATABASE company_db;
```

### 3. Import Schema
```sql
-- Connect to the database
\c company_db

-- Or from command line:
psql -U postgres -d company_db -f backend\database\company_db.sql
```

### 4. Verify Tables Exist
```sql
\dt

-- Should show:
-- users
-- company_profile
```

### 5. Restart Backend Server
After fixing the database:
```powershell
cd backend
npm run dev
```

## Check Backend Console

After restarting, you should see:
```
✅ Database connected successfully
   Database: company_db
   Host: localhost
```

If you see an error, check:
- PostgreSQL service is running
- Database credentials are correct
- Database exists
- Schema is imported

## Common Errors

### "relation 'users' does not exist"
- **Fix**: Import the schema: `psql -U postgres -d company_db -f backend\database\company_db.sql`

### "database 'company_db' does not exist"
- **Fix**: Create database: `CREATE DATABASE company_db;`

### "password authentication failed"
- **Fix**: Check `DB_PASSWORD` in `backend/.env`

### "connection refused"
- **Fix**: Check if PostgreSQL is running: `net start postgresql-x64-15`

