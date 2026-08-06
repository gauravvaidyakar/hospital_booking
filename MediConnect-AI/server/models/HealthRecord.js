const mongoose = require('mongoose');

const healthRecordSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    recordType: {
      type: String,
      enum: {
        values: [
          'heart_rate',
          'blood_pressure',
          'oxygen_level',
          'blood_sugar',
          'weight',
          'bmi',
          'sleep_hours',
          'water_intake',
          'temperature',
          'cholesterol',
        ],
      },
      required: [true, 'Record type is required'],
    },
    value: {
      type: mongoose.Schema.Types.Mixed,
      required: [true, 'Value is required'],
    },
    unit: {
      type: String,
      required: [true, 'Unit is required'],
    },
    date: {
      type: Date,
      default: Date.now,
    },
    notes: {
      type: String,
      maxlength: [500, 'Notes too long'],
    },
    source: {
      type: String,
      enum: ['manual', 'device', 'imported'],
      default: 'manual',
    },
    isAbnormal: {
      type: Boolean,
      default: false,
    },
    severity: {
      type: String,
      enum: ['normal', 'elevated', 'high', 'critical'],
      default: 'normal',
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
healthRecordSchema.index({ patient: 1, recordType: 1, date: -1 });
healthRecordSchema.index({ patient: 1, date: -1 });
healthRecordSchema.index({ recordType: 1 });
healthRecordSchema.index({ isAbnormal: 1 });

/**
 * Get latest readings for a patient
 */
healthRecordSchema.statics.getLatestReadings = function (patientId) {
  return this.aggregate([
    { $match: { patient: patientId } },
    { $sort: { date: -1 } },
    {
      $group: {
        _id: '$recordType',
        latestRecord: { $first: '$$ROOT' },
      },
    },
    { $replaceRoot: { newRoot: '$latestRecord' } },
  ]);
};

/**
 * Get records for a date range
 */
healthRecordSchema.statics.getByDateRange = function (
  patientId,
  recordType,
  startDate,
  endDate
) {
  return this.find({
    patient: patientId,
    recordType,
    date: { $gte: startDate, $lte: endDate },
  }).sort({ date: 1 });
};

/**
 * Check if value is within normal range
 */
healthRecordSchema.pre('save', function (next) {
  const normalRanges = {
    heart_rate: { min: 60, max: 100 },
    oxygen_level: { min: 95, max: 100 },
    bmi: { min: 18.5, max: 24.9 },
    temperature: { min: 36.1, max: 37.2 },
  };

  const range = normalRanges[this.recordType];
  if (range) {
    const val = Number(this.value);
    this.isAbnormal = val < range.min || val > range.max;
    this.severity = this.isAbnormal
      ? val < range.min * 0.9 || val > range.max * 1.1
        ? 'high'
        : 'elevated'
      : 'normal';
  }

  next();
});

module.exports = mongoose.model('HealthRecord', healthRecordSchema);

