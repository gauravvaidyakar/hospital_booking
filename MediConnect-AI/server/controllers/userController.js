const User = require('../models/User');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

/**
 * @desc    Get user profile
 * @route   GET /api/users/profile
 * @access  Private
 */
const getProfile = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.userId);

  if (!user) {
    return next(new AppError('User not found', 404));
  }

  res.status(200).json({
    success: true,
    user: user.getPublicProfile(),
  });
});

/**
 * @desc    Update user profile
 * @route   PUT /api/users/profile
 * @access  Private
 */
const updateProfile = catchAsync(async (req, res, next) => {
  const { name, phone, address, profileImage, preferredLanguage } = req.body;

  const updateFields = {};
  if (name) updateFields.name = name;
  if (phone) updateFields.phone = phone;
  if (profileImage) updateFields.profileImage = profileImage;
  if (preferredLanguage) updateFields.preferredLanguage = preferredLanguage;
  if (address) updateFields.address = address;

  const user = await User.findByIdAndUpdate(req.userId, updateFields, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    return next(new AppError('User not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    user,
  });
});

/**
 * @desc    Change password
 * @route   PUT /api/users/change-password
 * @access  Private
 */
const changePassword = catchAsync(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.userId).select('+password');

  if (!user) {
    return next(new AppError('User not found', 404));
  }

  // Check current password
  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    return next(new AppError('Current password is incorrect', 401));
  }

  // Update password
  user.password = newPassword;
  await user.save();

  res.status(200).json({
    success: true,
    message: 'Password changed successfully',
  });
});

/**
 * @desc    Update location
 * @route   PUT /api/users/location
 * @access  Private
 */
const updateLocation = catchAsync(async (req, res, next) => {
  const { latitude, longitude } = req.body;

  if (!latitude || !longitude) {
    return next(new AppError('Latitude and longitude are required', 400));
  }

  const user = await User.findByIdAndUpdate(
    req.userId,
    {
      location: {
        type: 'Point',
        coordinates: [longitude, latitude],
      },
    },
    { new: true }
  );

  res.status(200).json({
    success: true,
    message: 'Location updated',
    location: user.location,
  });
});

/**
 * @desc    Delete account
 * @route   DELETE /api/users/account
 * @access  Private
 */
const deleteAccount = catchAsync(async (req, res, next) => {
  await User.findByIdAndUpdate(req.userId, { isActive: false });

  res.status(200).json({
    success: true,
    message: 'Account deactivated successfully',
  });
});

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
  updateLocation,
  deleteAccount,
};

