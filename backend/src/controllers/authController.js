import { createUser, getUserByEmail, verifyPassword, updateMobileVerification, updateEmailVerification } from '../models/userModel.js';
import { createFirebaseUser, sendEmailVerification, sendSMSOTP } from '../services/firebaseService.js';
import { generateToken } from '../utils/jwt.js';
import { createHttpError } from '../utils/errors.js';
import { parsePhoneNumber } from 'libphonenumber-js';
import firebaseAdmin from '../config/firebase.js';

export const register = async (req, res, next) => {
  try {
    const { email, password, full_name, gender, mobile_no, signup_type } = req.body;

    // Validate phone number format
    if (!mobile_no || mobile_no.trim() === '') {
      throw createHttpError(400, 'Mobile number is required');
    }

    try {
      // Try to parse with default country if no country code is present
      let phoneNumber;
      if (mobile_no.startsWith('+')) {
        phoneNumber = parsePhoneNumber(mobile_no);
      } else {
        // If no country code, assume India (+91)
        phoneNumber = parsePhoneNumber(mobile_no, 'IN');
      }
      
      if (!phoneNumber || !phoneNumber.isValid()) {
        throw createHttpError(400, `Invalid mobile number format. Please include country code (e.g., +91 for India)`);
      }
      
      // Normalize to E.164 format
      const normalizedNumber = phoneNumber.format('E.164');
      // Update mobile_no to normalized format
      req.body.mobile_no = normalizedNumber;
    } catch (error) {
      if (error.status) {
        throw error;
      }
      throw createHttpError(400, `Invalid mobile number format: ${error.message}. Please use format like +919876543210`);
    }

    // Check if email already exists in database first
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      throw createHttpError(409, 'Email already exists');
    }

    // Create user in database first
    let user;
    try {
      user = await createUser({
        email,
        password,
        full_name,
        signup_type,
        gender,
        mobile_no,
      });
    } catch (dbError) {
      // If database insert fails, don't create Firebase user
      throw dbError;
    }

    // Create Firebase user after successful database insert
    try {
      await createFirebaseUser(email, password, full_name);
    } catch (firebaseError) {
      // If Firebase user already exists but not in DB (orphaned user), delete it and recreate
      if (firebaseError.status === 409 || firebaseError.statusCode === 409) {
        try {
          if (firebaseAdmin && firebaseAdmin.auth) {
            const firebaseUser = await firebaseAdmin.auth().getUserByEmail(email);
            await firebaseAdmin.auth().deleteUser(firebaseUser.uid);
            // Retry creating Firebase user
            await createFirebaseUser(email, password, full_name);
          } else {
            console.warn('Firebase Admin not available for cleanup');
          }
        } catch (cleanupError) {
          console.error('Failed to cleanup and recreate Firebase user:', cleanupError.message);
          // Don't throw - user is already in DB, Firebase can be synced later
          console.warn('User registered in database but Firebase sync failed. User can still login.');
        }
      } else {
        // Other Firebase error - log but don't fail registration since DB user is created
        console.error('Firebase user creation failed after DB insert:', firebaseError.message || firebaseError);
        // User is registered in DB, Firebase can be fixed later
      }
    }

    // Send email verification link (in production, this would send an actual email)
    let emailVerificationLink = null;
    try {
      emailVerificationLink = await sendEmailVerification(email);
    } catch (emailError) {
      console.warn('Email verification link generation failed:', emailError.message);
      // Don't fail registration if email verification fails
    }

    // Note: SMS OTP should be handled on the frontend using Firebase Client SDK
    // Backend will just mark it as pending verification

    res.status(201).json({
      success: true,
      message: 'User registered successfully. Please verify mobile OTP and email.',
      data: {
        user_id: user.id,
        email_verification_link: emailVerificationLink, // In production, this would be sent via email
      },
    });
  } catch (error) {
    // Log error for debugging
    console.error('Registration error:', {
      message: error.message,
      status: error.status || error.statusCode,
      code: error.code,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
    });
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await getUserByEmail(email);
    if (!user) {
      throw createHttpError(401, 'Invalid email or password');
    }

    const isPasswordValid = await verifyPassword(password, user.password);
    if (!isPasswordValid) {
      throw createHttpError(401, 'Invalid email or password');
    }

    // Generate JWT token
    const token = generateToken({
      id: user.id,
      email: user.email,
    });

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          full_name: user.full_name,
          is_mobile_verified: user.is_mobile_verified,
          is_email_verified: user.is_email_verified,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.query;
    const { email } = req.query;

    if (!email) {
      throw createHttpError(400, 'Email is required');
    }

    // In production, verify the token from Firebase
    // For now, we'll just update the database
    const user = await getUserByEmail(email);
    if (!user) {
      throw createHttpError(404, 'User not found');
    }

    await updateEmailVerification(user.id, true);

    res.json({
      success: true,
      message: 'Email verified successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const verifyMobile = async (req, res, next) => {
  try {
    const { user_id, otp } = req.body;

    if (!user_id || !otp) {
      throw createHttpError(400, 'User ID and OTP are required');
    }

    // Note: Actual OTP verification should be done on the frontend using Firebase Client SDK
    // Backend will just update the verification status when frontend confirms
    // For demo purposes, we'll accept any OTP (in production, verify with Firebase)

    await updateMobileVerification(user_id, true);

    res.json({
      success: true,
      message: 'Mobile number verified successfully',
    });
  } catch (error) {
    next(error);
  }
};

