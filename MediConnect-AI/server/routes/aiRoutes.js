const express = require('express');
const router = express.Router();
const {
  analyzeSymptoms,
  chatWithAI,
  recommendSpecialist,
  getHealthTips,
  getMedicineTips,
} = require('../controllers/aiController');
const { authenticate, optionalAuth } = require('../middleware/auth');

// Public routes
router.get('/health-tips', getHealthTips);

// Protected routes
router.post('/analyze-symptoms', authenticate, analyzeSymptoms);
router.post('/chat', authenticate, chatWithAI);
router.post('/recommend-specialist', authenticate, recommendSpecialist);
router.post('/medicine-tips', authenticate, getMedicineTips);

module.exports = router;

