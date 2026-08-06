const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getUsers,
  updateUserStatus,
  verifyDoctor,
  verifyHospital,
  getAllAppointments,
  getAnalytics,
} = require('../controllers/adminController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/roleAuth');

// All admin routes require authentication + admin role
router.get('/dashboard', authenticate, authorize('admin'), getDashboardStats);
router.get('/users', authenticate, authorize('admin'), getUsers);
router.put('/users/:id/status', authenticate, authorize('admin'), updateUserStatus);
router.put('/doctors/:id/verify', authenticate, authorize('admin'), verifyDoctor);
router.put('/hospitals/:id/verify', authenticate, authorize('admin'), verifyHospital);
router.get('/appointments', authenticate, authorize('admin'), getAllAppointments);
router.get('/analytics', authenticate, authorize('admin'), getAnalytics);

module.exports = router;

