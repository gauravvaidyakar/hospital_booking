const mongoose = require('mongoose');

const medicalRecordSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
    },
    hospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hospital',
    },
    recordType: {
      type: String,
      enum: {
        values: [
          'prescription',
          'lab_report',
          'xray',
          'mri',
          'ct_scan',
          'ultrasound',
          'blood_test',
          'urine_test',
          'ecg',
          'vaccination',
          'surgery_record',
          'discharge_summary',
          'other',
        ],
      },
      required: [true, 'Record type is required'],
    },
    title: {
      type: String,
      required: [true, 'Record title is required'],
      trim: true,
    },
    description: {
      type: String,
      maxlength: [1000, 'Description too long'],
    },
    diagnosis: {
      type: String,
    },
    medication: [
      {
        name: { type: String },
        dosage: { type: String },
        frequency: { type: String },
        duration: { type: String },
        prescribedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
      },
    ],
    fileUrl: {
      type: String,
    },
    fileType: {
      type: String,
      enum: ['pdf', 'image', 'document', 'other'],
      default: 'other',
    },
    fileSize: {
      type: Number, // in bytes
    },
    date: {
      type: Date,
      required: [true, 'Record date is required'],
      default: Date.now,
    },
    isConfidential: {
      type: Boolean,
      default: false,
    },
    tags: [
      {
        type: String,
        lowercase: true,
      },
    ],
    notes: {
      type: String,
      maxlength: [1000, 'Notes too long'],
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
medicalRecordSchema.index({ patient: 1, date: -1 });
medicalRecordSchema.index({ patient: 1, recordType: 1 });
medicalRecordSchema.index({ doctor: 1 });
medicalRecordSchema.index({ hospital: 1 });
medicalRecordSchema.index({ tags: 1 });

/**
 * Get records by type
 */
medicalRecordSchema.statics.findByType = function (patientId, recordType) {
  return this.find({ patient: patientId, recordType }).sort({ date: -1 });
};

/**
 * Get recent records
 */
medicalRecordSchema.statics.findRecent = function (patientId, limit = 10) {
  return this.find({ patient: patientId })
    .sort({ date: -1 })
    .limit(limit)
    .populate('doctor', 'user specialization')
    .populate('hospital', 'name');
};

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema);

