const express = require('express');
const router = express.Router();
const {
  register,
  login,
  googleLogin,
  verifyOTP,
  sendOTP,
  forgotPassword,
  resetPassword,
  getMe,
  logout,
} = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { authLimiter } = require('../middleware/rateLimiter');
const {
  registerValidator,
  loginValidator,
  forgotPasswordValidator,
  resetPasswordValidator,
  verifyOTPValidator,
} = require('../validators/authValidator');

// Public routes (with rate limiting for security)
router.post('/register', authLimiter, registerValidator, validate, register);
router.post('/login', authLimiter, loginValidator, validate, login);
router.post('/google', authLimiter, googleLogin);
router.post('/verify-otp', verifyOTPValidator, validate, verifyOTP);
router.post('/send-otp', authLimiter, sendOTP);
router.post('/forgot-password', authLimiter, forgotPasswordValidator, validate, forgotPassword);
router.put('/reset-password', authLimiter, resetPasswordValidator, validate, resetPassword);

// Protected routes
router.get('/me', authenticate, getMe);
router.get('/logout', authenticate, logout);

module.exports = router;

