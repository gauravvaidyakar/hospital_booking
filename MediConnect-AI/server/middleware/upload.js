const multer = require('multer');
const AppError = require('../utils/AppError');

/**
 * File upload configuration using multer
 * Stores files in memory for Cloudinary upload
 */

// Allowed file types
const allowedFileTypes = {
  images: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  documents: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  all: ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'],
};

// File size limits
const fileSizeLimits = {
  image: 5 * 1024 * 1024, // 5MB
  document: 10 * 1024 * 1024, // 10MB
};

// Storage configuration (memory storage for Cloudinary)
const storage = multer.memoryStorage();

// File filter
const fileFilter = (req, file, cb) => {
  const type = req.uploadType || 'images';
  const allowedTypes = allowedFileTypes[type] || allowedFileTypes.images;

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new AppError(
        `Invalid file type. Allowed types: ${allowedTypes.join(', ')}`,
        400
      ),
      false
    );
  }
};

// Create multer upload instance
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: fileSizeLimits.image,
  },
});

// Pre-configured uploads
const uploadProfileImage = upload.single('profileImage');
const uploadMedicalRecord = upload.single('record');
const uploadGallery = upload.array('images', 10); // Max 10 images
const uploadCertificates = upload.array('certificates', 5);
const uploadReviewImage = upload.single('reviewImage');

/**
 * Handle multer errors
 */
const handleUploadError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return next(new AppError('File too large. Maximum size is 5MB.', 400));
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return next(new AppError('Too many files uploaded.', 400));
    }
    return next(new AppError('File upload error.', 400));
  }
  next(err);
};

module.exports = {
  upload,
  uploadProfileImage,
  uploadMedicalRecord,
  uploadGallery,
  uploadCertificates,
  uploadReviewImage,
  handleUploadError,
};

