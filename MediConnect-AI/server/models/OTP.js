const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
    },
    otp: {
      type: String,
      required: [true, 'OTP is required'],
    },
    type: {
      type: String,
      enum: ['email_verification', 'password_reset', 'phone_verification', 'login'],
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    isUsed: {
      type: Boolean,
      default: false,
    },
    attempts: {
      type: Number,
      default: 0,
      max: 5,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
otpSchema.index({ email: 1, type: 1 });
otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL index
otpSchema.index({ createdAt: 1 }, { expireAfterSeconds: 600 }); // Auto-delete after 10 min

/**
 * Check if OTP is expired
 */
otpSchema.methods.isExpired = function () {
  return new Date() > this.expiresAt || this.isUsed;
};

/**
 * Verify OTP
 */
otpSchema.methods.verify = function (enteredOtp) {
  if (this.isExpired()) {
    return { valid: false, message: 'OTP has expired' };
  }
  if (this.attempts >= 5) {
    return { valid: false, message: 'Too many attempts. Request a new OTP' };
  }
  if (this.otp !== enteredOtp) {
    this.attempts += 1;
    this.save();
    return { valid: false, message: 'Invalid OTP' };
  }
  this.isUsed = true;
  this.save();
  return { valid: true, message: 'OTP verified successfully' };
};

module.exports = mongoose.model('OTP', otpSchema);

