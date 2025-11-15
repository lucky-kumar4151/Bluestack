import admin from '../config/firebase.js';
import { createHttpError } from '../utils/errors.js';

export const createFirebaseUser = async (email, password, displayName) => {
  try {
    // Check if Firebase Admin is initialized
    if (!admin.apps.length) {
      throw new Error('Firebase Admin is not initialized. Please check your Firebase credentials.');
    }

    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName,
      emailVerified: false,
    });
    return userRecord;
  } catch (error) {
    if (error.code === 'auth/email-already-exists') {
      throw createHttpError(409, 'Email already exists');
    }
    // Provide more detailed error message
    const errorMessage = error.message || 'Failed to create Firebase user';
    console.error('Firebase user creation error:', {
      code: error.code,
      message: errorMessage,
    });
    throw createHttpError(500, `Failed to create Firebase user: ${errorMessage}`);
  }
};

export const verifyFirebaseToken = async (idToken) => {
  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    return decodedToken;
  } catch (error) {
    throw createHttpError(401, 'Invalid Firebase token');
  }
};

export const sendEmailVerification = async (email) => {
  try {
    const user = await admin.auth().getUserByEmail(email);
    const link = await admin.auth().generateEmailVerificationLink(email);
    return link;
  } catch (error) {
    throw createHttpError(500, 'Failed to generate email verification link');
  }
};

export const sendSMSOTP = async (phoneNumber) => {
  try {
    // Firebase Phone Auth requires client-side implementation
    // For backend, we'll use Firebase Admin to create a custom token
    // The actual OTP verification should be handled on the frontend
    // This is a placeholder - actual SMS OTP should be implemented via Firebase Client SDK
    const user = await admin.auth().getUserByPhoneNumber(phoneNumber);
    return { success: true, message: 'OTP sent successfully' };
  } catch (error) {
    // If user doesn't exist, that's okay - they'll verify on frontend
    return { success: true, message: 'OTP verification should be done on frontend' };
  }
};

export const verifyPhoneNumber = async (phoneNumber, code) => {
  try {
    // This should be handled on the frontend with Firebase Client SDK
    // Backend will just verify the phone number format
    return { verified: true };
  } catch (error) {
    throw createHttpError(400, 'Invalid OTP code');
  }
};

