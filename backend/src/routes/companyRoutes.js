import express from 'express';
import {
  registerCompany,
  getCompanyProfile,
  updateCompany,
  handleLogoUpload,
  handleBannerUpload,
  uploadLogo,
  uploadBanner,
} from '../controllers/companyController.js';
import { authenticate } from '../middleware/auth.js';
import {
  companyRegisterValidation,
  validate,
  sanitizeInput,
} from '../middleware/validation.js';

const router = express.Router();

// All company routes require authentication
router.use(authenticate);

router.post(
  '/register',
  sanitizeInput,
  validate(companyRegisterValidation),
  registerCompany
);
router.get('/profile', getCompanyProfile);
router.put('/profile', sanitizeInput, updateCompany);
router.post('/upload-logo', uploadLogo, handleLogoUpload);
router.post('/upload-banner', uploadBanner, handleBannerUpload);

export default router;

