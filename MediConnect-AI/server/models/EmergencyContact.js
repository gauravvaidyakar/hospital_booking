const mongoose = require('mongoose');

const emergencyContactSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Contact name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Contact phone is required'],
    },
    relationship: {
      type: String,
      required: [true, 'Relationship is required'],
      enum: [
        'spouse',
        'parent',
        'sibling',
        'child',
        'friend',
        'neighbor',
        'colleague',
        'other',
      ],
    },
    email: {
      type: String,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    address: {
      type: String,
    },
    isPrimary: {
      type: Boolean,
      default: false,
    },
    isNotified: {
      type: Boolean,
      default: true,
    },
    priority: {
      type: Number,
      default: 1,
      min: 1,
      max: 10,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
emergencyContactSchema.index({ user: 1 });
emergencyContactSchema.index({ user: 1, isPrimary: 1 });

/**
 * Ensure only one primary contact per user
 */
emergencyContactSchema.pre('save', async function (next) {
  if (this.isPrimary) {
    await this.constructor.updateMany(
      { user: this.user, _id: { $ne: this._id } },
      { isPrimary: false }
    );
  }
  next();
});

module.exports = mongoose.model('EmergencyContact', emergencyContactSchema);

