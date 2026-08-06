const mongoose = require('mongoose');

const hospitalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: [true, 'Hospital name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    images: [
      {
        url: { type: String },
        caption: { type: String },
      },
    ],
    address: {
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      zipCode: { type: String, required: true },
      country: { type: String, default: 'India' },
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        required: true,
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
      },
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
    },
    email: {
      type: String,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    website: {
      type: String,
    },
    departments: [
      {
        name: { type: String, required: true },
        description: { type: String },
        headDoctor: { type: String },
      },
    ],
    openingHours: {
      monday: { open: String, close: String },
      tuesday: { open: String, close: String },
      wednesday: { open: String, close: String },
      thursday: { open: String, close: String },
      friday: { open: String, close: String },
      saturday: { open: String, close: String },
      sunday: { open: String, close: String },
    },
    isEmergencyAvailable: {
      type: Boolean,
      default: false,
    },
    emergencyServices: [
      {
        type: String,
        enum: [
          'trauma',
          'cardiac',
          'stroke',
          'pediatric',
          'burn',
          'poison',
          'mental_health',
        ],
      },
    ],
    bedsAvailable: {
      general: { type: Number, default: 0 },
      emergency: { type: Number, default: 0 },
    },
    icuBeds: {
      total: { type: Number, default: 0 },
      available: { type: Number, default: 0 },
    },
    operationTheatres: {
      total: { type: Number, default: 0 },
      available: { type: Number, default: 0 },
    },
    bloodBankAvailable: {
      type: Boolean,
      default: false,
    },
    bloodGroups: [
      {
        type: String,
        enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
      },
    ],
    amenities: [
      {
        type: String,
        enum: [
          'pharmacy',
          'cafeteria',
          'parking',
          'ambulance',
          'pharmacy',
          'lab',
          'radiology',
          'emergency',
        ],
      },
    ],
    ratings: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    registrationNumber: {
      type: String,
      required: [true, 'Hospital registration number is required'],
      unique: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
hospitalSchema.index({ location: '2dsphere' });
hospitalSchema.index({ name: 'text', 'address.city': 'text', 'address.state': 'text' });
hospitalSchema.index({ 'address.city': 1 });
hospitalSchema.index({ ratings: -1 });
hospitalSchema.index({ isEmergencyAvailable: 1 });

// Virtual fields
hospitalSchema.virtual('doctors', {
  ref: 'Doctor',
  localField: '_id',
  foreignField: 'hospital',
});

hospitalSchema.virtual('appointments', {
  ref: 'Appointment',
  localField: '_id',
  foreignField: 'hospital',
});

/**
 * Check if emergency services are available
 */
hospitalSchema.methods.hasEmergencyService = function () {
  return this.isEmergencyAvailable && this.emergencyServices.length > 0;
};

/**
 * Get available bed count
 */
hospitalSchema.methods.getTotalAvailableBeds = function () {
  return (this.bedsAvailable.general || 0) + (this.bedsAvailable.emergency || 0);
};

module.exports = mongoose.model('Hospital', hospitalSchema);

