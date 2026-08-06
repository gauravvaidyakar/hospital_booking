const express = require('express');
const router = express.Router();
const {
  createOrder,
  verifyPayment,
  getPayments,
  refundPayment,
  getPaymentStats,
} = require('../controllers/paymentController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/roleAuth');

// All payment routes require authentication
router.post('/create-order', authenticate, createOrder);
router.post('/verify', authenticate, verifyPayment);
router.get('/', authenticate, getPayments);

// Admin only
router.post('/refund', authenticate, authorize('admin'), refundPayment);
router.get('/stats/admin', authenticate, authorize('admin'), getPaymentStats);

module.exports = router;

