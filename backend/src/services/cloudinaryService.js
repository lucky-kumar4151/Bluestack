import cloudinary from '../config/cloudinary.js';
import { createHttpError } from '../utils/errors.js';
import { Readable } from 'stream';
import { createReadStream } from 'fs';

export const uploadImage = async (file, folder = 'company_images') => {
  try {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
          transformation: [
            { width: 1000, height: 1000, crop: 'limit' },
            { quality: 'auto' },
          ],
        },
        (error, result) => {
          if (error) {
            reject(createHttpError(500, 'Failed to upload image to Cloudinary'));
          } else {
            resolve(result.secure_url);
          }
        }
      );

      if (file.buffer) {
        const stream = Readable.from(file.buffer);
        stream.pipe(uploadStream);
      } else if (file.path) {
        const stream = createReadStream(file.path);
        stream.pipe(uploadStream);
      } else {
        reject(createHttpError(400, 'Invalid file format'));
      }
    });
  } catch (error) {
    throw createHttpError(500, 'Image upload failed');
  }
};

export const deleteImage = async (imageUrl) => {
  try {
    const publicId = imageUrl.split('/').slice(-2).join('/').split('.')[0];
    await cloudinary.uploader.destroy(publicId);
    return { success: true };
  } catch (error) {
    console.error('Error deleting image:', error);
    // Don't throw error - image deletion is not critical
    return { success: false };
  }
};

