const crypto = require('crypto');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Hospital = require('../models/Hospital');
const Ambulance = require('../models/Ambulance');
const OTPModel = require('../models/OTP');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');
const { sendOTPEmail } = require('../services/emailService');
const { sendOTPSMS } = require('../services/smsService');

/**
 * Generate JWT token and send response
 */
const sendTokenResponse = (user, statusCode, res) => {
  const token = user.generateAuthToken();

  // Remove password from output
  user.password = undefined;

  // Cookie options
  const cookieOptions = {
    expires: new Date(
      Date.now() + parseInt(process.env.JWT_COOKIE_EXPIRE) * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
  };

  res.status(statusCode).cookie('token', token, cookieOptions).json({
    success: true,
    token,
    user,
  });
};

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = catchAsync(async (req, res, next) => {
  const { name, email, phone, password, role } = req.body;

  // Check if user exists
  const existingUser = await User.findOne({
    $or: [{ email }, { phone }],
  });

  if (existingUser) {
    const field = existingUser.email === email ? 'email' : 'phone';
    return next(new AppError(`User with this ${field} already exists`, 400));
  }

  // Create user
  const user = await User.create({
    name,
    email,
    phone,
    password,
    role: role || 'patient',
  });

  // Create role-specific profile
  if (role === 'doctor') {
    await Doctor.create({
      user: user._id,
      hospital: req.body.hospitalId,
      specialization: req.body.specialization || 'General Physician',
      experience: req.body.experience || 0,
      consultationFee: req.body.consultationFee || 0,
      licenseNumber: req.body.licenseNumber || `TEMP-${Date.now()}`,
      qualifications: req.body.qualifications || [],
    });
  } else if (role === 'hospital') {
    await Hospital.create({
      user: user._id,
      name,
      phone,
      address: {
        street: req.body.street || '',
        city: req.body.city || '',
        state: req.body.state || '',
        zipCode: req.body.zipCode || '',
      },
      location: {
        type: 'Point',
        coordinates: req.body.coordinates || [0, 0],
      },
      registrationNumber: `HOSP-${Date.now()}`,
    });
  } else if (role === 'ambulance') {
    await Ambulance.create({
      driver: user._id,
      hospital: req.body.hospitalId,
      vehicleNumber: req.body.vehicleNumber || `AMB-${Date.now()}`,
      driverName: name,
      driverPhone: phone,
    });
  }

  // Send OTP for email verification
  const otp = user.generateOTP();
  await user.save({ validateBeforeSave: false });

  // Save OTP in OTP model
  await OTPModel.create({
    email: user.email,
    otp,
    type: 'email_verification',
    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
  });

  // Send OTP email
  await sendOTPEmail(user.email, otp, 'email_verification');

  sendTokenResponse(user, 201, res);
});

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  // Check if user exists (include password)
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    return next(new AppError('Invalid email or password', 401));
  }

  // Check if user is active
  if (!user.isActive) {
    return next(
      new AppError('Your account has been deactivated. Contact support.', 401)
    );
  }

  // Check password
  const isPasswordMatch = await user.comparePassword(password);
  if (!isPasswordMatch) {
    return next(new AppError('Invalid email or password', 401));
  }

  // Update last login
  user.lastLogin = new Date();
  await user.save({ validateBeforeSave: false });

  sendTokenResponse(user, 200, res);
});

/**
 * @desc    Google OAuth login
 * @route   POST /api/auth/google
 * @access  Public
 */
const googleLogin = catchAsync(async (req, res, next) => {
  const { email, name, googleId, profileImage } = req.body;

  if (!email || !googleId) {
    return next(new AppError('Google authentication data incomplete', 400));
  }

  // Check if user exists
  let user = await User.findOne({ $or: [{ email }, { googleId }] });

  if (user) {
    // Update google ID if not set
    if (!user.googleId) {
      user.googleId = googleId;
      await user.save({ validateBeforeSave: false });
    }
  } else {
    // Create new user
    user = await User.create({
      name,
      email,
      phone: req.body.phone || `${Date.now()}@placeholder.com`,
      password: crypto.randomBytes(20).toString('hex'),
      googleId,
      profileImage: profileImage || '',
      isVerified: true,
      role: 'patient',
    });
  }

  user.lastLogin = new Date();
  await user.save({ validateBeforeSave: false });

  sendTokenResponse(user, 200, res);
});

/**
 * @desc    Verify email with OTP
 * @route   POST /api/auth/verify-otp
 * @access  Public
 */
const verifyOTP = catchAsync(async (req, res, next) => {
  const { email, otp } = req.body;

  const otpRecord = await OTPModel.findOne({
    email,
    type: 'email_verification',
    isUsed: false,
  }).sort({ createdAt: -1 });

  if (!otpRecord) {
    return next(new AppError('No OTP found. Request a new one.', 400));
  }

  const result = otpRecord.verify(otp);
  if (!result.valid) {
    return next(new AppError(result.message, 400));
  }

  // Mark user as verified
  const user = await User.findOneAndUpdate(
    { email },
    { isVerified: true },
    { new: true }
  );

  res.status(200).json({
    success: true,
    message: 'Email verified successfully',
  });
});

/**
 * @desc    Send OTP
 * @route   POST /api/auth/send-otp
 * @access  Public
 */
const sendOTP = catchAsync(async (req, res, next) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError('User not found', 404));
  }

  // Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  // Save OTP
  await OTPModel.create({
    email,
    otp,
    type: req.body.type || 'email_verification',
    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
  });

  // Send OTP
  await sendOTPEmail(email, otp, req.body.type || 'email_verification');

  res.status(200).json({
    success: true,
    message: 'OTP sent successfully',
  });
});

/**
 * @desc    Forgot password
 * @route   POST /api/auth/forgot-password
 * @access  Public
 */
const forgotPassword = catchAsync(async (req, res, next) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError('No user found with this email', 404));
  }

  // Generate reset token
  const resetToken = user.generateResetPasswordToken();
  await user.save({ validateBeforeSave: false });

  // Send reset token via email
  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
  
  await sendOTPEmail(
    email,
    resetToken,
    'password_reset'
  );

  res.status(200).json({
    success: true,
    message: 'Password reset link sent to email',
    resetToken, // Remove in production
  });
});

/**
 * @desc    Reset password
 * @route   PUT /api/auth/reset-password
 * @access  Public
 */
const resetPassword = catchAsync(async (req, res, next) => {
  const { token, password } = req.body;

  // Hash the token
  const hashedToken = crypto
    .createHash('sha256')
    .update(token)
    .digest('hex');

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    return next(new AppError('Invalid or expired reset token', 400));
  }

  // Update password
  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();

  sendTokenResponse(user, 200, res);
});

/**
 * @desc    Get current logged in user
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.userId);

  res.status(200).json({
    success: true,
    user,
  });
});

/**
 * @desc    Logout user
 * @route   GET /api/auth/logout
 * @access  Private
 */
const logout = catchAsync(async (req, res, next) => {
  res.cookie('token', 'none', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
});

module.exports = {
  register,
  login,
  googleLogin,
  verifyOTP,
  sendOTP,
  forgotPassword,
  resetPassword,
  getMe,
  logout,
};

