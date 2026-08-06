const AppError = require('../utils/AppError');

/**
 * Role-based authorization middleware
 * Restricts access to specific user roles
 *
 * Usage: authorize('admin'), authorize('doctor', 'hospital')
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError('Authentication required.', 401));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError(
          `Access denied. Role '${req.user.role}' is not authorized for this action.`,
          403
        )
      );
    }

    next();
  };
};

/**
 * Check if user owns the resource or is admin
 * Useful for patient-specific data access
 */
const authorizeOwner = (paramIdField = 'id') => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError('Authentication required.', 401));
    }

    // Admin can access all resources
    if (req.user.role === 'admin') {
      return next();
    }

    // Check if user ID matches the resource owner
    const resourceId = req.params[paramIdField] || req.body[paramIdField];
    const userId = req.user._id.toString();

    if (resourceId && resourceId !== userId) {
      return next(
        new AppError('Access denied. You do not own this resource.', 403)
      );
    }

    next();
  };
};

/**
 * Restrict based on specific permissions
 * Extensible for fine-grained access control
 */
const hasPermission = (...permissions) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError('Authentication required.', 401));
    }

    // Admin has all permissions
    if (req.user.role === 'admin') {
      return next();
    }

    // Check role-based permissions
    const rolePermissions = {
      doctor: ['view_appointments', 'manage_profile', 'write_prescriptions'],
      patient: ['book_appointment', 'view_medical_records'],
      hospital: ['manage_doctors', 'view_reports'],
      ambulance: ['manage_bookings', 'update_location'],
    };

    const userPermissions = rolePermissions[req.user.role] || [];
    const hasAllPermissions = permissions.every((p) =>
      userPermissions.includes(p)
    );

    if (!hasAllPermissions) {
      return next(
        new AppError(
          'Access denied. Insufficient permissions.',
          403
        )
      );
    }

    next();
  };
};

module.exports = { authorize, authorizeOwner, hasPermission };

