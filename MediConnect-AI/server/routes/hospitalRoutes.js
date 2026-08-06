const express = require('express');
const router = express.Router();
const {
  getHospitals,
  getHospital,
  createHospitalProfile,
  updateHospitalProfile,
  getNearbyHospitals,
  updateBeds,
  getDepartments,
  getAnalytics,
} = require('../controllers/hospitalController');
const { authenticate, optionalAuth } = require('../middleware/auth');
const { authorize } = require('../middleware/roleAuth');

// Public routes
router.get('/', optionalAuth, getHospitals);
router.get('/nearby', getNearbyHospitals);
router.get('/:id', optionalAuth, getHospital);
router.get('/:id/departments', getDepartments);

// Protected routes (hospital only)
router.post('/profile', authenticate, authorize('hospital'), createHospitalProfile);
router.put('/profile', authenticate, authorize('hospital'), updateHospitalProfile);
router.put('/beds', authenticate, authorize('hospital'), updateBeds);
router.get('/analytics/dashboard', authenticate, authorize('hospital'), getAnalytics);

module.exports = router;

