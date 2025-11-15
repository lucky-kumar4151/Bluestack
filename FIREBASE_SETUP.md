# Firebase Setup Instructions

## Error: Firebase API Key Not Configured

The error `POST https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=your_firebase_api_key 400 (Bad Request)` indicates that Firebase credentials are not configured.

## How to Get Firebase Credentials

### Step 1: Go to Firebase Console
1. Visit [Firebase Console](https://console.firebase.google.com/)
2. Sign in with your Google account
3. Create a new project or select an existing one

### Step 2: Enable Authentication
1. In your Firebase project, go to **Authentication** in the left sidebar
2. Click **Get Started**
3. Enable **Email/Password** authentication:
   - Click on "Email/Password"
   - Toggle "Enable" to ON
   - Click "Save"
4. Enable **Phone** authentication (for SMS OTP):
   - Click on "Phone"
   - Toggle "Enable" to ON
   - Click "Save"

### Step 3: Get Web App Credentials
1. Click the **gear icon** (⚙️) next to "Project Overview"
2. Select **Project Settings**
3. Scroll down to **Your apps** section
4. Click the **Web icon** (`</>`) to add a web app
5. Register your app (give it a nickname like "Bluestock Company App")
6. **Copy the Firebase configuration object** - it looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdefghijklmnop"
};
```

### Step 4: Update frontend/.env File

Open `frontend/.env` and replace the placeholder values:

```env
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdefghijklmnop
```

**Important:** Replace all the values with your actual Firebase credentials from Step 3.

### Step 5: Restart the Frontend Server

After updating the `.env` file:
1. Stop the frontend server (Ctrl+C)
2. Restart it:
   ```powershell
   cd frontend
   npm run dev
   ```

### Step 6: Test Registration

Try registering a user again. The Firebase authentication should now work.

## Backend Firebase Setup (Optional for Full Functionality)

For backend features, you also need Firebase Admin SDK credentials:

1. In Firebase Console, go to **Project Settings** > **Service Accounts**
2. Click **Generate new private key**
3. Download the JSON file
4. Update `backend/.env` with:
   - `FIREBASE_PROJECT_ID` - from the JSON file
   - `FIREBASE_PRIVATE_KEY` - from the JSON file (keep the `\n` characters)
   - `FIREBASE_CLIENT_EMAIL` - from the JSON file

## Troubleshooting

### Error: "Firebase is not configured"
- Check that all values in `frontend/.env` are updated (not placeholders)
- Ensure the `.env` file is in the `frontend/` directory
- Restart the dev server after updating `.env`

### Error: "Invalid API key"
- Double-check that you copied the API key correctly
- Make sure there are no extra spaces or quotes in the `.env` file

### Error: "Email already in use"
- This means the email is already registered in Firebase
- Try with a different email or use the login page

### Phone Authentication Not Working
- Ensure Phone authentication is enabled in Firebase Console
- Check that you've set up billing (required for phone auth)
- Verify the phone number format includes country code (e.g., +919876543210)

## Quick Test

After configuration, you should see in the browser console:
```
✅ Firebase initialized successfully
```

If you see:
```
⚠️ Firebase is not configured...
```
Then your `.env` file still has placeholder values.

