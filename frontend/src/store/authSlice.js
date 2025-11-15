import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { registerUser, loginUser, verifyEmail, verifyMobile } from '../api/authApi';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebase';

// Async thunks
export const register = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      // Register in backend first - backend will handle Firebase user creation
      // This ensures database and Firebase stay in sync
      const response = await registerUser(userData);
      
      // After successful backend registration, sign in with Firebase for client-side auth
      if (auth) {
        try {
          // Try to sign in (user was created by backend)
          await signInWithEmailAndPassword(auth, userData.email, userData.password);
        } catch (firebaseError) {
          // If sign in fails, it's okay - user is still registered in backend
          console.warn('Firebase sign-in after registration:', firebaseError.message);
        }
      }
      
      return response;
    } catch (error) {
      // Provide more helpful error messages
      let errorMessage = error.message;
      
      if (error.response?.status === 409) {
        // Conflict - email or mobile already exists
        errorMessage = error.response.data.message || 'This email or mobile number is already registered. Please use different credentials or login.';
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message.includes('Firebase is not configured')) {
        errorMessage = 'Firebase is not configured. Please contact the administrator.';
      }
      
      return rejectWithValue(errorMessage);
    }
  }
);

export const login = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      // Check if Firebase is configured
      if (!auth) {
        throw new Error('Firebase is not configured. Please update your .env file with Firebase credentials.');
      }
      
      // Sign in with Firebase
      await signInWithEmailAndPassword(auth, credentials.email, credentials.password);
      
      // Login to backend
      const response = await loginUser(credentials);
      return response;
    } catch (error) {
      // Provide more helpful error messages
      let errorMessage = error.message;
      
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'No account found with this email. Please register first.';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Incorrect password. Please try again.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address. Please check your email format.';
      } else if (error.message.includes('Firebase is not configured')) {
        errorMessage = 'Firebase is not configured. Please contact the administrator.';
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }
      
      return rejectWithValue(errorMessage);
    }
  }
);

export const verifyEmailAction = createAsyncThunk(
  'auth/verifyEmail',
  async ({ email, token }, { rejectWithValue }) => {
    try {
      const response = await verifyEmail(email, token);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const verifyMobileAction = createAsyncThunk(
  'auth/verifyMobile',
  async ({ userId, otp }, { rejectWithValue }) => {
    try {
      const response = await verifyMobile(userId, otp);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('token') || null,
    isAuthenticated: !!localStorage.getItem('token'),
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
    },
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      localStorage.setItem('token', action.payload.token);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data.user;
        state.token = action.payload.data.token;
        state.isAuthenticated = true;
        localStorage.setItem('token', action.payload.data.token);
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, setCredentials, clearError } = authSlice.actions;
export default authSlice.reducer;

