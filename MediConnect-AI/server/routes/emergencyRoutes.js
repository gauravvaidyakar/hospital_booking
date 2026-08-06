const express = require('express');
const router = express.Router();
const {
  sosEmergency,
  getNearbyServices,
  addEmergencyContact,
  getEmergencyContacts,
  deleteEmergencyContact,
} = require('../controllers/emergencyController');
const { authenticate } = require('../middleware/auth');
const { emergencyLimiter } = require('../middleware/rateLimiter');

// Emergency routes (with strict rate limiting)
router.post('/sos', authenticate, emergencyLimiter, sosEmergency);
router.get('/nearby-services', getNearbyServices);

// Emergency contacts
router.post('/contacts', authenticate, addEmergencyContact);
router.get('/contacts', authenticate, getEmergencyContacts);
router.delete('/contacts/:id', authenticate, deleteEmergencyContact);

module.exports = router;

