import pool from '../config/database.js';
import bcrypt from 'bcrypt';
import { createHttpError } from '../utils/errors.js';

export const createUser = async (userData) => {
  const { email, password, full_name, signup_type, gender, mobile_no } = userData;

  const hashedPassword = await bcrypt.hash(password, 10);

  const query = `
    INSERT INTO users (email, password, full_name, signup_type, gender, mobile_no)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING id, email, full_name, signup_type, gender, mobile_no, is_mobile_verified, is_email_verified, created_at
  `;

  const values = [email, hashedPassword, full_name, signup_type, gender, mobile_no];

  try {
    const result = await pool.query(query, values);
    return result.rows[0];
  } catch (error) {
    console.error('Database error in createUser:', {
      code: error.code,
      message: error.message,
      detail: error.detail,
      constraint: error.constraint,
    });
    
    if (error.code === '23505') {
      // Unique constraint violation
      if (error.constraint === 'users_email_key') {
        throw createHttpError(409, 'Email already exists');
      }
      if (error.constraint === 'users_mobile_no_key') {
        throw createHttpError(409, 'Mobile number already exists');
      }
    }
    
    if (error.code === '42P01') {
      // Table doesn't exist
      throw createHttpError(500, 'Database table not found. Please run the database migration script.');
    }
    
    if (error.code === '3D000') {
      // Database doesn't exist
      throw createHttpError(500, 'Database not found. Please create the database first.');
    }
    
    if (error.code === '28P01') {
      // Authentication failed
      throw createHttpError(500, 'Database authentication failed. Please check your database credentials.');
    }
    
    throw createHttpError(500, `Failed to create user: ${error.message}`);
  }
};

export const getUserByEmail = async (email) => {
  const query = 'SELECT * FROM users WHERE email = $1';
  const result = await pool.query(query, [email]);

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0];
};

export const getUserById = async (id) => {
  const query = 'SELECT id, email, full_name, signup_type, gender, mobile_no, is_mobile_verified, is_email_verified, created_at, updated_at FROM users WHERE id = $1';
  const result = await pool.query(query, [id]);

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0];
};

export const verifyPassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};

export const updateMobileVerification = async (userId, isVerified = true) => {
  const query = `
    UPDATE users
    SET is_mobile_verified = $1, updated_at = CURRENT_TIMESTAMP
    WHERE id = $2
    RETURNING id, is_mobile_verified
  `;
  const result = await pool.query(query, [isVerified, userId]);
  return result.rows[0];
};

export const updateEmailVerification = async (userId, isVerified = true) => {
  const query = `
    UPDATE users
    SET is_email_verified = $1, updated_at = CURRENT_TIMESTAMP
    WHERE id = $2
    RETURNING id, is_email_verified
  `;
  const result = await pool.query(query, [isVerified, userId]);
  return result.rows[0];
};

export const updateUser = async (userId, userData) => {
  const { full_name, gender } = userData;
  const updates = [];
  const values = [];
  let paramCount = 1;

  if (full_name) {
    updates.push(`full_name = $${paramCount++}`);
    values.push(full_name);
  }

  if (gender) {
    updates.push(`gender = $${paramCount++}`);
    values.push(gender);
  }

  if (updates.length === 0) {
    return await getUserById(userId);
  }

  updates.push(`updated_at = CURRENT_TIMESTAMP`);
  values.push(userId);

  const query = `
    UPDATE users
    SET ${updates.join(', ')}
    WHERE id = $${paramCount}
    RETURNING id, email, full_name, signup_type, gender, mobile_no, is_mobile_verified, is_email_verified, created_at, updated_at
  `;

  const result = await pool.query(query, values);
  return result.rows[0];
};

