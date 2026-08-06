const express = require('express');
const router = express.Router();
const {
  getDoctors,
  getDoctor,
  createDoctorProfile,
  updateDoctorProfile,
  updateAvailability,
  toggleStatus,
  updateLocation,
  getNearbyDoctors,
  getPatients,
} = require('../controllers/doctorController');
const { authenticate, optionalAuth } = require('../middleware/auth');
const { authorize } = require('../middleware/roleAuth');
const validate = require('../middleware/validate');
const {
  createDoctorProfileValidator,
  updateAvailabilityValidator,
} = require('../validators/doctorValidator');

// Public routes
router.get('/', optionalAuth, getDoctors);
router.get('/nearby', getNearbyDoctors);
router.get('/:id', optionalAuth, getDoctor);

// Protected routes (doctor only)
router.post('/profile', authenticate, authorize('doctor'), createDoctorProfileValidator, validate, createDoctorProfile);
router.put('/profile', authenticate, authorize('doctor'), updateDoctorProfile);
router.put('/availability', authenticate, authorize('doctor'), updateAvailabilityValidator, validate, updateAvailability);
router.put('/status', authenticate, authorize('doctor'), toggleStatus);
router.put('/location', authenticate, authorize('doctor'), updateLocation);
router.get('/:id/patients', authenticate, authorize('doctor'), getPatients);

module.exports = router;

