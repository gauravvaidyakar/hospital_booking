const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    hospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hospital',
      required: [true, 'Hospital association is required'],
    },
    specialization: {
      type: String,
      required: [true, 'Specialization is required'],
      trim: true,
    },
    qualifications: [
      {
        degree: { type: String, required: true },
        institution: { type: String, required: true },
        year: { type: Number, required: true },
      },
    ],
    experience: {
      type: Number,
      required: [true, 'Years of experience is required'],
      min: [0, 'Experience cannot be negative'],
    },
    consultationFee: {
      type: Number,
      required: [true, 'Consultation fee is required'],
      min: [0, 'Fee cannot be negative'],
    },
    currency: {
      type: String,
      default: 'INR',
    },
    languages: [
      {
        type: String,
        trim: true,
      },
    ],
    availability: [
      {
        day: {
          type: String,
          enum: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
        },
        startTime: { type: String }, // e.g., "09:00"
        endTime: { type: String }, // e.g., "17:00"
        isAvailable: { type: Boolean, default: true },
      },
    ],
    isAvailable: {
      type: Boolean,
      default: true,
    },
    isOnline: {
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
        type: [Number],
        default: [0, 0],
      },
    },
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
    patientsTreated: {
      type: Number,
      default: 0,
    },
    certificates: [
      {
        title: { type: String },
        issuer: { type: String },
        year: { type: Number },
        fileUrl: { type: String },
      },
    ],
    bio: {
      type: String,
      maxlength: [500, 'Bio cannot exceed 500 characters'],
    },
    services: [
      {
        type: String,
        enum: [
          'clinic_visit',
          'video_consultation',
          'home_visit',
        ],
      },
    ],
    isVerified: {
      type: Boolean,
      default: false,
    },
    licenseNumber: {
      type: String,
      required: [true, 'Medical license number is required'],
      unique: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes for search performance
doctorSchema.index({ specialization: 1 });
doctorSchema.index({ 'availability.day': 1 });
doctorSchema.index({ ratings: -1 });
doctorSchema.index({ consultationFee: 1 });
doctorSchema.index({ 'location': '2dsphere' });
doctorSchema.index({ isAvailable: 1, isVerified: 1 });

// Virtual for appointments
doctorSchema.virtual('appointments', {
  ref: 'Appointment',
  localField: '_id',
  foreignField: 'doctor',
});

/**
 * Calculate average rating
 */
doctorSchema.methods.calculateRating = function () {
  return this.ratings;
};

module.exports = mongoose.model('Doctor', doctorSchema);

