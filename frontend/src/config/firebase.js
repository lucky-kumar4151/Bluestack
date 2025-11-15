import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Check if Firebase is configured
const isFirebaseConfigured = firebaseConfig.apiKey && 
  firebaseConfig.apiKey !== 'your_firebase_api_key' &&
  firebaseConfig.projectId && 
  firebaseConfig.projectId !== 'your_firebase_project_id';

if (!isFirebaseConfigured) {
  console.warn('⚠️ Firebase is not configured. Please update frontend/.env with your Firebase credentials.');
  console.warn('Get your credentials from: https://console.firebase.google.com/');
}

let app;
let auth;

try {
  if (isFirebaseConfigured) {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    console.log('✅ Firebase initialized successfully');
  } else {
    // Create a mock auth object to prevent errors
    console.warn('⚠️ Using mock Firebase auth. Authentication will not work until Firebase is configured.');
    auth = null;
  }
} catch (error) {
  console.error('❌ Firebase initialization error:', error.message);
  auth = null;
}

export { auth };
export default app;

