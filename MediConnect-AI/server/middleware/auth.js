const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

/**
 * Authentication middleware
 * Verifies JWT token from Authorization header or cookie
 */
const authenticate = catchAsync(async (req, res, next) => {
  let token;

  // Check Authorization header
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  // Check cookie (fallback)
  if (!token && req.cookies?.token) {
    token = req.cookies.token;
  }

  // No token found
  if (!token) {
    return next(new AppError('Authentication required. Please log in.', 401));
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check if user still exists
    const user = await User.findById(decoded.id);
    if (!user) {
      return next(
        new AppError('User belonging to this token no longer exists.', 401)
      );
    }

    // Check if user is active
    if (!user.isActive) {
      return next(
        new AppError('Your account has been deactivated. Contact support.', 401)
      );
    }

    // Attach user to request
    req.user = user;
    req.userId = user._id;
    req.userRole = user.role;

    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return next(new AppError('Invalid token. Please log in again.', 401));
    }
    if (error.name === 'TokenExpiredError') {
      return next(new AppError('Token expired. Please log in again.', 401));
    }
    return next(new AppError('Authentication failed.', 401));
  }
});

/**
 * Optional authentication - doesn't throw error if no token
 * Useful for public routes where user data is optional
 */
const optionalAuth = catchAsync(async (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);
      if (user && user.isActive) {
        req.user = user;
        req.userId = user._id;
        req.userRole = user.role;
      }
    } catch (error) {
      // Silently fail - user remains unauthenticated
    }
  }

  next();
});

module.exports = { authenticate, optionalAuth };

