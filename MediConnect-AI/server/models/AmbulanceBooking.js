const mongoose = require('mongoose');

const ambulanceBookingSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    ambulance: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Ambulance',
      required: true,
    },
    hospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hospital',
    },
    pickupLocation: {
      address: { type: String, required: true },
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
      },
    },
    dropLocation: {
      address: { type: String },
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
      },
    },
    status: {
      type: String,
      enum: {
        values: [
          'requested',
          'accepted',
          'en_route',
          'arrived',
          'transporting',
          'completed',
          'cancelled',
        ],
      },
      default: 'requested',
    },
    emergencyType: {
      type: String,
      enum: [
        'accident',
        'cardiac',
        'breathing',
        'pregnancy',
        'injury',
        'burn',
        'poisoning',
        'stroke',
        'other',
      ],
      default: 'other',
    },
    description: {
      type: String,
      maxlength: [500, 'Description too long'],
    },
    estimatedArrival: {
      type: Date,
    },
    distance: {
      type: Number, // in km
    },
    estimatedFare: {
      type: Number,
    },
    actualFare: {
      type: Number,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'waived'],
      default: 'pending',
    },
    patientCondition: {
      type: String,
      enum: ['stable', 'moderate', 'critical', 'unknown'],
      default: 'unknown',
    },
    isEmergency: {
      type: Boolean,
      default: false,
    },
    sosAlert: {
      type: Boolean,
      default: false,
    },
    completedAt: {
      type: Date,
    },
    cancelledAt: {
      type: Date,
    },
    cancellationReason: {
      type: String,
    },
    driverRating: {
      type: Number,
      min: 1,
      max: 5,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ambulanceBookingSchema.index({ patient: 1, createdAt: -1 });
ambulanceBookingSchema.index({ ambulance: 1, status: 1 });
ambulanceBookingSchema.index({ status: 1 });
ambulanceBookingSchema.index({ isEmergency: 1, status: 1 });

/**
 * Calculate estimated time of arrival
 */
ambulanceBookingSchema.methods.calculateETA = function (driverSpeedKmh = 40) {
  if (this.distance) {
    const hours = this.distance / driverSpeedKmh;
    const minutes = Math.round(hours * 60);
    this.estimatedArrival = new Date(Date.now() + minutes * 60 * 1000);
    return minutes;
  }
  return null;
};

module.exports = mongoose.model('AmbulanceBooking', ambulanceBookingSchema);

