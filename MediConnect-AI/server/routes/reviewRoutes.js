const express = require('express');
const router = express.Router();
const {
  createReview,
  getReviews,
  updateReview,
  deleteReview,
  markHelpful,
} = require('../controllers/reviewController');
const { authenticate, optionalAuth } = require('../middleware/auth');
const { authorize } = require('../middleware/roleAuth');

// Public routes
router.get('/:targetType/:targetId', optionalAuth, getReviews);

// Protected routes
router.post('/', authenticate, authorize('patient'), createReview);
router.put('/:id', authenticate, updateReview);
router.delete('/:id', authenticate, deleteReview);
router.put('/:id/helpful', authenticate, markHelpful);

module.exports = router;

