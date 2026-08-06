const express = require('express');
const router = express.Router();
const {
  addHealthRecord,
  getHealthRecords,
  getLatestReadings,
  getHealthAnalytics,
  addMedicalRecord,
  getMedicalRecords,
  deleteHealthRecord,
  getHealthSummary,
} = require('../controllers/healthController');
const { authenticate } = require('../middleware/auth');

// All health routes require authentication
router.post('/records', authenticate, addHealthRecord);
router.get('/records', authenticate, getHealthRecords);
router.get('/latest', authenticate, getLatestReadings);
router.get('/analytics', authenticate, getHealthAnalytics);
router.get('/summary', authenticate, getHealthSummary);
router.delete('/records/:id', authenticate, deleteHealthRecord);

// Medical records (documents)
router.post('/medical-records', authenticate, addMedicalRecord);
router.get('/medical-records', authenticate, getMedicalRecords);

module.exports = router;

