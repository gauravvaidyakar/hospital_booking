const express = require('express');
const router = express.Router();
const {
  getNearbyAmbulances,
  bookAmbulance,
  updateBookingStatus,
  getBookings,
  trackAmbulance,
  rateRide,
} = require('../controllers/ambulanceController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/roleAuth');

// Public routes
router.get('/nearby', getNearbyAmbulances);

// Protected routes
router.post('/book', authenticate, authorize('patient'), bookAmbulance);
router.get('/bookings', authenticate, getBookings);
router.get('/:id/track', authenticate, trackAmbulance);
router.put('/:id/status', authenticate, authorize('ambulance'), updateBookingStatus);
router.post('/:id/rate', authenticate, authorize('patient'), rateRide);

module.exports = router;

