import express from 'express';
import {
  register,
  login,
  verifyEmail,
  verifyMobile,
} from '../controllers/authController.js';
import {
  registerValidation,
  loginValidation,
  validate,
  sanitizeInput,
} from '../middleware/validation.js';

const router = express.Router();

router.post('/register', sanitizeInput, validate(registerValidation), register);
router.post('/login', sanitizeInput, validate(loginValidation), login);
router.get('/verify-email', verifyEmail);
router.post('/verify-mobile', verifyMobile);

export default router;

