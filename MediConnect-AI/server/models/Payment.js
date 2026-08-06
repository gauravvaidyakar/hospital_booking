const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    appointment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    amount: {
      type: Number,
      required: [true, 'Payment amount is required'],
      min: [0, 'Amount cannot be negative'],
    },
    currency: {
      type: String,
      default: 'INR',
      enum: ['INR', 'USD'],
    },
    paymentMethod: {
      type: String,
      enum: [
        'razorpay',
        'stripe',
        'cash',
        'card',
        'upi',
        'net_banking',
      ],
      default: 'razorpay',
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded', 'partially_refunded'],
      default: 'pending',
    },
    razorpayOrderId: {
      type: String,
    },
    razorpayPaymentId: {
      type: String,
    },
    razorpaySignature: {
      type: String,
    },
    stripePaymentIntentId: {
      type: String,
    },
    invoiceUrl: {
      type: String,
    },
    receiptUrl: {
      type: String,
    },
    refundAmount: {
      type: Number,
      default: 0,
    },
    refundReason: {
      type: String,
    },
    paymentDate: {
      type: Date,
    },
    metadata: {
      type: Map,
      of: String,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
paymentSchema.index({ appointment: 1 });
paymentSchema.index({ user: 1 });
paymentSchema.index({ status: 1 });
paymentSchema.index({ razorpayOrderId: 1 });
paymentSchema.index({ createdAt: -1 });

/**
 * Generate invoice number
 */
paymentSchema.pre('save', function (next) {
  if (!this.invoiceUrl) {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    this.invoiceUrl = `INV-${timestamp}${random}`;
  }
  next();
});

/**
 * Check if payment is refundable
 */
paymentSchema.methods.isRefundable = function () {
  return this.status === 'completed' && (!this.refundAmount || this.refundAmount < this.amount);
};

module.exports = mongoose.model('Payment', paymentSchema);

