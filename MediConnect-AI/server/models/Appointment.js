const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: true,
    },
    hospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hospital',
      required: true,
    },
    date: {
      type: Date,
      required: [true, 'Appointment date is required'],
    },
    timeSlot: {
      start: {
        type: String,
        required: [true, 'Start time is required'],
      },
      end: {
        type: String,
        required: [true, 'End time is required'],
      },
    },
    type: {
      type: String,
      enum: {
        values: ['clinic', 'video', 'home'],
        message: 'Invalid appointment type: {VALUE}',
      },
      default: 'clinic',
    },
    status: {
      type: String,
      enum: {
        values: [
          'pending',
          'confirmed',
          'cancelled',
          'completed',
          'rescheduled',
          'no_show',
        ],
      },
      default: 'pending',
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'refunded', 'failed'],
      default: 'pending',
    },
    payment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Payment',
    },
    symptoms: {
      type: String,
      maxlength: [500, 'Symptoms description too long'],
    },
    notes: {
      type: String,
      maxlength: [500, 'Notes too long'],
    },
    prescription: {
      type: String,
    },
    documents: [
      {
        name: { type: String },
        url: { type: String },
        type: { type: String },
      },
    ],
    qrCode: {
      type: String,
    },
    isVideoCallActive: {
      type: Boolean,
      default: false,
    },
    meetingLink: {
      type: String,
    },
    cancellationReason: {
      type: String,
      maxlength: [300, 'Cancellation reason too long'],
    },
    rescheduledFrom: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment',
    },
    reminders: {
      emailSent: { type: Boolean, default: false },
      smsSent: { type: Boolean, default: false },
      pushSent: { type: Boolean, default: false },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
appointmentSchema.index({ patient: 1, date: -1 });
appointmentSchema.index({ doctor: 1, date: -1 });
appointmentSchema.index({ hospital: 1, date: -1 });
appointmentSchema.index({ status: 1 });
appointmentSchema.index({ date: 1 });
appointmentSchema.index({ type: 1 });

/**
 * Check if appointment can be cancelled
 */
appointmentSchema.methods.canCancel = function () {
  const appointmentDate = new Date(this.date);
  const now = new Date();
  const hoursUntilAppointment = (appointmentDate - now) / (1000 * 60 * 60);
  return (
    ['pending', 'confirmed'].includes(this.status) &&
    hoursUntilAppointment > 4
  );
};

/**
 * Check if appointment can be rescheduled
 */
appointmentSchema.methods.canReschedule = function () {
  return this.canCancel(); // Same logic as cancel
};

module.exports = mongoose.model('Appointment', appointmentSchema);

