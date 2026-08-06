const Payment = require('../models/Payment');
const Appointment = require('../models/Appointment');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');
const paymentService = require('../services/paymentService');

/**
 * @desc    Create payment order
 * @route   POST /api/payments/create-order
 * @access  Private
 */
const createOrder = catchAsync(async (req, res, next) => {
  const { appointmentId, amount, currency = 'INR' } = req.body;

  const appointment = await Appointment.findById(appointmentId);
  if (!appointment) {
    return next(new AppError('Appointment not found', 404));
  }

  const result = await paymentService.createOrder(
    amount || 0,
    currency,
    `APT-${appointmentId}`
  );

  if (!result.success) {
    return next(new AppError('Failed to create payment order', 500));
  }

  // Save payment record
  const payment = await paymentService.createPaymentRecord({
    appointment: appointmentId,
    user: req.userId,
    amount: result.amount / 100,
    currency,
    razorpayOrderId: result.orderId,
  });

  res.status(201).json({
    success: true,
    orderId: result.orderId,
    amount: result.amount,
    currency: result.currency,
    paymentId: payment._id,
    key: process.env.RAZORPAY_KEY_ID,
  });
});

/**
 * @desc    Verify payment
 * @route   POST /api/payments/verify
 * @access  Private
 */
const verifyPayment = catchAsync(async (req, res, next) => {
  const { orderId, paymentId, signature, appointmentId } = req.body;

  const isValid = paymentService.verifyPayment(orderId, paymentId, signature);

  if (!isValid) {
    return next(new AppError('Payment verification failed', 400));
  }

  // Update payment status
  const payment = await Payment.findOneAndUpdate(
    { razorpayOrderId: orderId },
    {
      status: 'completed',
      razorpayPaymentId: paymentId,
      razorpaySignature: signature,
      paymentDate: new Date(),
    },
    { new: true }
  );

  // Update appointment payment status
  await Appointment.findByIdAndUpdate(appointmentId, {
    paymentStatus: 'completed',
    status: 'confirmed',
  });

  res.status(200).json({
    success: true,
    message: 'Payment verified successfully',
    data: payment,
  });
});

/**
 * @desc    Get user's payments
 * @route   GET /api/payments
 * @access  Private
 */
const getPayments = catchAsync(async (req, res, next) => {
  const { page = 1, limit = 10 } = req.query;

  const payments = await Payment.find({ user: req.userId })
    .populate({
      path: 'appointment',
      populate: [
        { path: 'doctor', populate: { path: 'user', select: 'name' } },
        { path: 'hospital', select: 'name' },
      ],
    })
    .sort({ createdAt: -1 })
    .skip((parseInt(page) - 1) * parseInt(limit))
    .limit(parseInt(limit));

  const total = await Payment.countDocuments({ user: req.userId });

  res.status(200).json({
    success: true,
    count: payments.length,
    total,
    data: payments,
  });
});

/**
 * @desc    Process refund
 * @route   POST /api/payments/refund
 * @access  Private (admin)
 */
const refundPayment = catchAsync(async (req, res, next) => {
  const { paymentId, amount, reason } = req.body;

  const payment = await Payment.findById(paymentId);
  if (!payment) {
    return next(new AppError('Payment not found', 404));
  }

  if (!payment.isRefundable()) {
    return next(new AppError('Payment is not refundable', 400));
  }

  const result = await paymentService.processRefund(
    payment.razorpayPaymentId,
    amount,
    reason
  );

  if (!result.success) {
    return next(new AppError('Refund processing failed', 500));
  }

  payment.status = 'refunded';
  payment.refundAmount = amount || payment.amount;
  payment.refundReason = reason;
  await payment.save();

  // Update appointment
  await Appointment.findByIdAndUpdate(payment.appointment, {
    paymentStatus: 'refunded',
  });

  res.status(200).json({
    success: true,
    message: 'Refund processed',
    data: payment,
  });
});

/**
 * @desc    Get payment statistics (admin)
 * @route   GET /api/payments/stats
 * @access  Private (admin)
 */
const getPaymentStats = catchAsync(async (req, res, next) => {
  const stats = await Payment.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        totalAmount: { $sum: '$amount' },
      },
    },
  ]);

  const totalRevenue = await Payment.aggregate([
    { $match: { status: 'completed' } },
    { $group: { _id: null, total: { $sum: '$amount' } } },
  ]);

  res.status(200).json({
    success: true,
    data: {
      byStatus: stats,
      totalRevenue: totalRevenue[0]?.total || 0,
    },
  });
});

module.exports = {
  createOrder,
  verifyPayment,
  getPayments,
  refundPayment,
  getPaymentStats,
};

