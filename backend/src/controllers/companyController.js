import { createCompanyProfile, getCompanyProfileByOwnerId, updateCompanyProfile } from '../models/companyModel.js';
import { uploadImage, deleteImage } from '../services/cloudinaryService.js';
import { createHttpError } from '../utils/errors.js';
import multer from 'multer';

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(createHttpError(400, 'Only image files are allowed'), false);
    }
  },
});

export const uploadLogo = upload.single('logo');
export const uploadBanner = upload.single('banner');

export const registerCompany = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Check if company profile already exists
    const existingProfile = await getCompanyProfileByOwnerId(userId);
    if (existingProfile) {
      throw createHttpError(409, 'Company profile already exists. Use update endpoint instead.');
    }

    const companyData = {
      owner_id: userId,
      ...req.body,
    };

    const company = await createCompanyProfile(companyData);

    res.status(201).json({
      success: true,
      message: 'Company profile created successfully',
      data: company,
    });
  } catch (error) {
    next(error);
  }
};

export const getCompanyProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const company = await getCompanyProfileByOwnerId(userId);

    if (!company) {
      throw createHttpError(404, 'Company profile not found');
    }

    res.json({
      success: true,
      data: company,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCompany = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Check if company profile exists
    const existingProfile = await getCompanyProfileByOwnerId(userId);
    if (!existingProfile) {
      throw createHttpError(404, 'Company profile not found. Please register first.');
    }

    const company = await updateCompanyProfile(userId, req.body);

    res.json({
      success: true,
      message: 'Company profile updated successfully',
      data: company,
    });
  } catch (error) {
    next(error);
  }
};

export const handleLogoUpload = async (req, res, next) => {
  try {
    if (!req.file) {
      throw createHttpError(400, 'No file uploaded');
    }

    const userId = req.user.id;
    const existingProfile = await getCompanyProfileByOwnerId(userId);

    // Delete old logo if exists
    if (existingProfile && existingProfile.logo_url) {
      await deleteImage(existingProfile.logo_url);
    }

    // Upload new logo
    const logoUrl = await uploadImage(req.file, 'company_logos');

    // Update company profile
    const company = await updateCompanyProfile(userId, { logo_url: logoUrl });

    res.json({
      success: true,
      message: 'Logo uploaded successfully',
      data: {
        logo_url: company.logo_url,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const handleBannerUpload = async (req, res, next) => {
  try {
    if (!req.file) {
      throw createHttpError(400, 'No file uploaded');
    }

    const userId = req.user.id;
    const existingProfile = await getCompanyProfileByOwnerId(userId);

    // Delete old banner if exists
    if (existingProfile && existingProfile.banner_url) {
      await deleteImage(existingProfile.banner_url);
    }

    // Upload new banner
    const bannerUrl = await uploadImage(req.file, 'company_banners');

    // Update company profile
    const company = await updateCompanyProfile(userId, { banner_url: bannerUrl });

    res.json({
      success: true,
      message: 'Banner uploaded successfully',
      data: {
        banner_url: company.banner_url,
      },
    });
  } catch (error) {
    next(error);
  }
};

