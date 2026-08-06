const cloudinary = require('cloudinary').v2;

/**
 * Cloudinary Service - Image & File Upload
 * 
 * Placeholder implementation. Configure with your Cloudinary credentials
 * to enable actual cloud uploads.
 */

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'placeholder_cloud_name',
  api_key: process.env.CLOUDINARY_API_KEY || 'placeholder_api_key',
  api_secret: process.env.CLOUDINARY_API_SECRET || 'placeholder_api_secret',
});

/**
 * Upload a file to Cloudinary
 * @param {Object} file - File object from multer (buffer, mimetype, originalname)
 * @param {string} folder - Cloudinary folder name
 * @returns {Object} Upload result with URL
 */
const uploadFile = async (file, folder = 'mediconnect') => {
  try {
    if (!file || !file.buffer) {
      // Return placeholder when no file or Cloudinary is not configured
      return getPlaceholderResponse(folder);
    }

    // Convert buffer to base64
    const b64 = Buffer.from(file.buffer).toString('base64');
    const dataURI = `data:${file.mimetype};base64,${b64}`;

    const result = await cloudinary.uploader.upload(dataURI, {
      folder: `mediconnect/${folder}`,
      resource_type: 'auto',
      transformation: [
        { quality: 'auto', fetch_format: 'auto' },
      ],
    });

    return {
      success: true,
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      format: result.format,
      size: result.bytes,
    };
  } catch (error) {
    console.error('❌ Cloudinary upload failed:', error.message);
    // Return placeholder on failure
    return getPlaceholderResponse(folder);
  }
};

/**
 * Upload multiple files
 */
const uploadMultipleFiles = async (files, folder = 'mediconnect') => {
  if (!files || files.length === 0) {
    return [];
  }

  const uploadPromises = files.map((file) => uploadFile(file, folder));
  const results = await Promise.allSettled(uploadPromises);
  
  return results
    .filter((r) => r.status === 'fulfilled')
    .map((r) => r.value);
};

/**
 * Delete a file from Cloudinary
 */
const deleteFile = async (publicId) => {
  try {
    if (!publicId || publicId.includes('placeholder')) {
      return { success: true, message: 'Placeholder file, nothing to delete' };
    }

    const result = await cloudinary.uploader.destroy(publicId);
    return { success: result.result === 'ok', publicId };
  } catch (error) {
    console.error('❌ Cloudinary delete failed:', error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Get placeholder URL when Cloudinary is not configured
 */
const getPlaceholderResponse = (folder = 'mediconnect') => {
  const placeholders = {
    profile: 'https://via.placeholder.com/150?text=User',
    doctors: 'https://via.placeholder.com/300?text=Doctor',
    hospitals: 'https://via.placeholder.com/400x300?text=Hospital',
    records: 'https://via.placeholder.com/200?text=Record',
    reviews: 'https://via.placeholder.com/100?text=Review',
    default: 'https://via.placeholder.com/200?text=MediConnect',
  };

  return {
    success: true,
    url: placeholders[folder] || placeholders.default,
    publicId: `placeholder_${Date.now()}`,
    width: 200,
    height: 200,
    format: 'png',
    size: 0,
    placeholder: true,
  };
};

module.exports = {
  uploadFile,
  uploadMultipleFiles,
  deleteFile,
};

