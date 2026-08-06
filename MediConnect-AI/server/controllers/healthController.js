const HealthRecord = require('../models/HealthRecord');
const MedicalRecord = require('../models/MedicalRecord');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

/**
 * @desc    Add health record
 * @route   POST /api/health/records
 * @access  Private
 */
const addHealthRecord = catchAsync(async (req, res, next) => {
  const { recordType, value, unit, date, notes } = req.body;

  const record = await HealthRecord.create({
    patient: req.userId,
    recordType,
    value,
    unit,
    date: date || new Date(),
    notes,
  });

  res.status(201).json({
    success: true,
    message: 'Health record added',
    data: record,
  });
});

/**
 * @desc    Get health records
 * @route   GET /api/health/records
 * @access  Private
 */
const getHealthRecords = catchAsync(async (req, res, next) => {
  const { recordType, startDate, endDate, limit = 50 } = req.query;

  const query = { patient: req.userId };

  if (recordType) query.recordType = recordType;
  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) query.date.$lte = new Date(endDate);
  }

  const records = await HealthRecord.find(query)
    .sort({ date: -1 })
    .limit(parseInt(limit));

  res.status(200).json({
    success: true,
    count: records.length,
    data: records,
  });
});

/**
 * @desc    Get latest health readings
 * @route   GET /api/health/latest
 * @access  Private
 */
const getLatestReadings = catchAsync(async (req, res, next) => {
  const records = await HealthRecord.getLatestReadings(req.userId);

  res.status(200).json({
    success: true,
    data: records,
  });
});

/**
 * @desc    Get health analytics
 * @route   GET /api/health/analytics
 * @access  Private
 */
const getHealthAnalytics = catchAsync(async (req, res, next) => {
  const { recordType, days = 30 } = req.query;

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - parseInt(days));

  const matchQuery = {
    patient: req.userId,
    date: { $gte: startDate },
  };

  if (recordType) matchQuery.recordType = recordType;

  // Get daily averages
  const analytics = await HealthRecord.aggregate([
    { $match: matchQuery },
    {
      $group: {
        _id: {
          date: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
          type: '$recordType',
        },
        avgValue: { $avg: { $toDouble: '$value' } },
        minValue: { $min: { $toDouble: '$value' } },
        maxValue: { $max: { $toDouble: '$value' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.date': 1 } },
  ]);

  // Get overall stats
  const stats = await HealthRecord.aggregate([
    { $match: { patient: req.userId } },
    {
      $group: {
        _id: '$recordType',
        latestValue: { $last: '$value' },
        avgValue: { $avg: { $toDouble: '$value' } },
        minValue: { $min: { $toDouble: '$value' } },
        maxValue: { $max: { $toDouble: '$value' } },
        count: { $sum: 1 },
        unit: { $last: '$unit' },
      },
    },
  ]);

  res.status(200).json({
    success: true,
    data: {
      dailyAnalytics: analytics,
      overallStats: stats,
      period: `${days} days`,
    },
  });
});

/**
 * @desc    Add medical record (documents)
 * @route   POST /api/health/medical-records
 * @access  Private
 */
const addMedicalRecord = catchAsync(async (req, res, next) => {
  const { recordType, title, description, fileUrl, date, tags } = req.body;

  const record = await MedicalRecord.create({
    patient: req.userId,
    recordType,
    title,
    description,
    fileUrl,
    date: date || new Date(),
    tags: tags || [],
  });

  res.status(201).json({
    success: true,
    message: 'Medical record added',
    data: record,
  });
});

/**
 * @desc    Get medical records
 * @route   GET /api/health/medical-records
 * @access  Private
 */
const getMedicalRecords = catchAsync(async (req, res, next) => {
  const { recordType, page = 1, limit = 10 } = req.query;

  const query = { patient: req.userId };
  if (recordType) query.recordType = recordType;

  const records = await MedicalRecord.find(query)
    .sort({ date: -1 })
    .skip((parseInt(page) - 1) * parseInt(limit))
    .limit(parseInt(limit));

  const total = await MedicalRecord.countDocuments(query);

  res.status(200).json({
    success: true,
    count: records.length,
    total,
    totalPages: Math.ceil(total / parseInt(limit)),
    currentPage: parseInt(page),
    data: records,
  });
});

/**
 * @desc    Delete health record
 * @route   DELETE /api/health/records/:id
 * @access  Private
 */
const deleteHealthRecord = catchAsync(async (req, res, next) => {
  const record = await HealthRecord.findOneAndDelete({
    _id: req.params.id,
    patient: req.userId,
  });

  if (!record) {
    return next(new AppError('Record not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Record deleted',
  });
});

/**
 * @desc    Get health summary
 * @route   GET /api/health/summary
 * @access  Private
 */
const getHealthSummary = catchAsync(async (req, res, next) => {
  const latest = await HealthRecord.getLatestReadings(req.userId);

  // Calculate BMI if weight available
  const weightRecord = latest.find((r) => r.recordType === 'weight');
  const heightRecord = await HealthRecord.findOne({
    patient: req.userId,
    recordType: 'bmi',
  }).sort({ date: -1 });

  const summary = {
    lastUpdated: new Date(),
    metrics: latest,
    bmi: heightRecord?.value || null,
    recordsCount: await HealthRecord.countDocuments({ patient: req.userId }),
    streak: await calculateTrackingStreak(req.userId),
  };

  res.status(200).json({
    success: true,
    data: summary,
  });
});

/**
 * Calculate consecutive days of health tracking
 */
const calculateTrackingStreak = async (patientId) => {
  const records = await HealthRecord.find({ patient: patientId })
    .sort({ date: -1 })
    .limit(30);

  if (records.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < records.length; i++) {
    const recordDate = new Date(records[i].date);
    recordDate.setHours(0, 0, 0, 0);

    const diffDays = Math.round(
      (today.getTime() - recordDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === streak) {
      streak++;
    } else if (diffDays > streak) {
      break;
    }
  }

  return streak;
};

module.exports = {
  addHealthRecord,
  getHealthRecords,
  getLatestReadings,
  getHealthAnalytics,
  addMedicalRecord,
  getMedicalRecords,
  deleteHealthRecord,
  getHealthSummary,
};

