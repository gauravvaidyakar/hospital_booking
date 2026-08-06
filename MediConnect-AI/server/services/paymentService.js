const Razorpay = require('razorpay');
const Payment = require('../models/Payment');
const AppError = require('../utils/AppError');

/**
 * Payment service for Razorpay integration
 */

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'placeholder_key_id',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'placeholder_key_secret',
});

/**
 * Create a Razorpay order
 */
const createOrder = async (amount, currency = 'INR', receipt = '', notes = {}) => {
  try {
    const options = {
      amount: Math.round(amount * 100), // Amount in paise
      currency,
      receipt: receipt || `receipt_${Date.now()}`,
      notes,
    };

    const order = await razorpay.orders.create(options);
    return {
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    };
  } catch (error) {
    console.error('❌ Razorpay order creation failed:', error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Verify Razorpay payment signature
 */
const verifyPayment = (orderId, paymentId, signature) => {
  const crypto = require('crypto');
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  return expectedSignature === signature;
};

/**
 * Process refund
 */
const processRefund = async (paymentId, amount = null, reason = '') => {
  try {
    const refundOptions = {
      payment_id: paymentId,
    };

    if (amount) {
      refundOptions.amount = Math.round(amount * 100); // Amount in paise
    }

    if (reason) {
      refundOptions.notes = { reason };
    }

    const refund = await razorpay.payments.refund(refundOptions);
    return {
      success: true,
      refundId: refund.id,
      amount: refund.amount / 100,
      status: refund.status,
    };
  } catch (error) {
    console.error('❌ Refund processing failed:', error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Capture payment (for orders paid later)
 */
const capturePayment = async (paymentId, amount, currency = 'INR') => {
  try {
    const payment = await razorpay.payments.capture(
      paymentId,
      Math.round(amount * 100),
      currency
    );
    return { success: true, payment };
  } catch (error) {
    console.error('❌ Payment capture failed:', error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Fetch payment details
 */
const fetchPayment = async (paymentId) => {
  try {
    const payment = await razorpay.payments.fetch(paymentId);
    return { success: true, payment };
  } catch (error) {
    console.error('❌ Fetch payment failed:', error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Create payment record in database
 */
const createPaymentRecord = async (paymentData) => {
  try {
    const payment = await Payment.create(paymentData);
    return payment;
  } catch (error) {
    throw new AppError('Failed to create payment record', 500);
  }
};

/**
 * Update payment status
 */
const updatePaymentStatus = async (paymentId, status, additionalData = {}) => {
  try {
    const updateData = { status, ...additionalData };

    if (status === 'completed') {
      updateData.paymentDate = new Date();
    }

    const payment = await Payment.findByIdAndUpdate(paymentId, updateData, {
      new: true,
      runValidators: true,
    });

    return payment;
  } catch (error) {
    throw new AppError('Failed to update payment status', 500);
  }
};

module.exports = {
  createOrder,
  verifyPayment,
  processRefund,
  capturePayment,
  fetchPayment,
  createPaymentRecord,
  updatePaymentStatus,
};

