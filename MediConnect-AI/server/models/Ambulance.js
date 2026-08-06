const mongoose = require('mongoose');

const ambulanceSchema = new mongoose.Schema(
  {
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    hospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hospital',
      required: true,
    },
    vehicleNumber: {
      type: String,
      required: [true, 'Vehicle number is required'],
      unique: true,
      uppercase: true,
    },
    vehicleType: {
      type: String,
      enum: {
        values: ['basic', 'advanced', 'icu'],
        message: 'Invalid vehicle type: {VALUE}',
      },
      default: 'basic',
    },
    driverName: {
      type: String,
      required: [true, 'Driver name is required'],
    },
    driverPhone: {
      type: String,
      required: [true, 'Driver phone is required'],
    },
    driverPhoto: {
      type: String,
      default: '',
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    isOnDuty: {
      type: Boolean,
      default: false,
    },
    currentLocation: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        default: [0, 0],
      },
    },
    lastLocationUpdate: {
      type: Date,
      default: Date.now,
    },
    equipment: [
      {
        name: { type: String },
        isAvailable: { type: Boolean, default: true },
      },
    ],
    amenities: [
      {
        type: String,
        enum: [
          'oxygen',
          'ventilator',
          'defibrillator',
          'stretcher',
          'first_aid',
          'ac',
        ],
      },
    ],
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalTrips: {
      type: Number,
      default: 0,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    insuranceInfo: {
      provider: { type: String },
      policyNumber: { type: String },
      expiryDate: { type: Date },
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ambulanceSchema.index({ currentLocation: '2dsphere' });
ambulanceSchema.index({ isAvailable: 1, isVerified: 1 });
ambulanceSchema.index({ vehicleType: 1 });
ambulanceSchema.index({ hospital: 1 });

/**
 * Update driver's current location
 */
ambulanceSchema.methods.updateLocation = function (longitude, latitude) {
  this.currentLocation.coordinates = [longitude, latitude];
  this.lastLocationUpdate = new Date();
  return this.save();
};

/**
 * Calculate distance to a point (in km)
 */
ambulanceSchema.methods.getDistanceTo = function (longitude, latitude) {
  const [lng1, lat1] = this.currentLocation.coordinates;
  const R = 6371; // Earth's radius in km
  const dLat = ((latitude - lat1) * Math.PI) / 180;
  const dLng = ((longitude - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((latitude * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in km
};

module.exports = mongoose.model('Ambulance', ambulanceSchema);

