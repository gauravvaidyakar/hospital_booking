const Hospital = require('../models/Hospital');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');
const { paginateResults } = require('../utils/helpers');

/**
 * @desc    Get all hospitals with filters
 * @route   GET /api/hospitals
 * @access  Public
 */
const getHospitals = catchAsync(async (req, res, next) => {
  const {
    page,
    limit,
    city,
    department,
    emergency,
    minRating,
    search,
    sort,
  } = req.query;

  const query = { isVerified: true };

  if (city) {
    query['address.city'] = { $regex: city, $options: 'i' };
  }

  if (department) {
    query['departments.name'] = { $regex: department, $options: 'i' };
  }

  if (emergency === 'true') {
    query.isEmergencyAvailable = true;
  }

  if (minRating) {
    query.ratings = { $gte: parseFloat(minRating) };
  }

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { 'address.city': { $regex: search, $options: 'i' } },
      { 'address.state': { $regex: search, $options: 'i' } },
    ];
  }

  let sortOption = { ratings: -1 };
  if (sort === 'name') sortOption = { name: 1 };
  if (sort === 'beds') sortOption = { 'bedsAvailable.general': -1 };

  const result = await paginateResults(
    Hospital,
    query,
    parseInt(page) || 1,
    parseInt(limit) || 10
  );

  res.status(200).json(result);
});

/**
 * @desc    Get single hospital
 * @route   GET /api/hospitals/:id
 * @access  Public
 */
const getHospital = catchAsync(async (req, res, next) => {
  const hospital = await Hospital.findById(req.params.id)
    .populate('doctors')
    .populate('user', 'name email phone');

  if (!hospital) {
    return next(new AppError('Hospital not found', 404));
  }

  res.status(200).json({
    success: true,
    data: hospital,
  });
});

/**
 * @desc    Create hospital profile
 * @route   POST /api/hospitals/profile
 * @access  Private (hospital)
 */
const createHospitalProfile = catchAsync(async (req, res, next) => {
  const existingHospital = await Hospital.findOne({ user: req.userId });
  if (existingHospital) {
    return next(new AppError('Hospital profile already exists', 400));
  }

  const hospital = await Hospital.create({
    user: req.userId,
    name: req.body.name,
    description: req.body.description,
    address: req.body.address,
    location: {
      type: 'Point',
      coordinates: req.body.coordinates || [0, 0],
    },
    phone: req.body.phone,
    email: req.body.email,
    registrationNumber: req.body.registrationNumber,
    departments: req.body.departments || [],
  });

  res.status(201).json({
    success: true,
    message: 'Hospital profile created',
    data: hospital,
  });
});

/**
 * @desc    Update hospital profile
 * @route   PUT /api/hospitals/profile
 * @access  Private (hospital)
 */
const updateHospitalProfile = catchAsync(async (req, res, next) => {
  const allowedUpdates = [
    'name', 'description', 'images', 'address',
    'phone', 'email', 'website', 'departments',
    'openingHours', 'isEmergencyAvailable', 'emergencyServices',
    'bedsAvailable', 'icuBeds', 'operationTheatres',
    'bloodBankAvailable', 'bloodGroups', 'amenities',
  ];

  const updates = {};
  allowedUpdates.forEach((field) => {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  });

  const hospital = await Hospital.findOneAndUpdate(
    { user: req.userId },
    updates,
    { new: true, runValidators: true }
  );

  if (!hospital) {
    return next(new AppError('Hospital profile not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Hospital profile updated',
    data: hospital,
  });
});

/**
 * @desc    Get nearby hospitals
 * @route   GET /api/hospitals/nearby
 * @access  Public
 */
const getNearbyHospitals = catchAsync(async (req, res, next) => {
  const { latitude, longitude, maxDistance = 5000 } = req.query;

  if (!latitude || !longitude) {
    return next(new AppError('Latitude and longitude are required', 400));
  }

  const hospitals = await Hospital.find({
    location: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [parseFloat(longitude), parseFloat(latitude)],
        },
        $maxDistance: parseInt(maxDistance),
      },
    },
    isVerified: true,
  }).limit(20);

  res.status(200).json({
    success: true,
    count: hospitals.length,
    data: hospitals,
  });
});

/**
 * @desc    Update bed availability
 * @route   PUT /api/hospitals/beds
 * @access  Private (hospital)
 */
const updateBeds = catchAsync(async (req, res, next) => {
  const { general, emergency, icu } = req.body;

  const updates = {};
  if (general !== undefined) updates['bedsAvailable.general'] = general;
  if (emergency !== undefined) updates['bedsAvailable.emergency'] = emergency;
  if (icu !== undefined) updates['icuBeds.available'] = icu;

  const hospital = await Hospital.findOneAndUpdate(
    { user: req.userId },
    updates,
    { new: true }
  );

  res.status(200).json({
    success: true,
    message: 'Bed availability updated',
    data: {
      general: hospital.bedsAvailable.general,
      emergency: hospital.bedsAvailable.emergency,
      icu: hospital.icuBeds.available,
    },
  });
});

/**
 * @desc    Get hospital departments
 * @route   GET /api/hospitals/:id/departments
 * @access  Public
 */
const getDepartments = catchAsync(async (req, res, next) => {
  const hospital = await Hospital.findById(req.params.id).select('departments');

  if (!hospital) {
    return next(new AppError('Hospital not found', 404));
  }

  res.status(200).json({
    success: true,
    count: hospital.departments.length,
    data: hospital.departments,
  });
});

/**
 * @desc    Get hospital analytics
 * @route   GET /api/hospitals/analytics
 * @access  Private (hospital)
 */
const getAnalytics = catchAsync(async (req, res, next) => {
  const Appointment = require('../models/Appointment');
  const hospital = await Hospital.findOne({ user: req.userId });

  if (!hospital) {
    return next(new AppError('Hospital not found', 404));
  }

  const totalAppointments = await Appointment.countDocuments({ hospital: hospital._id });
  const todayAppointments = await Appointment.countDocuments({
    hospital: hospital._id,
    date: { $gte: new Date().setHours(0, 0, 0, 0) },
  });
  const completedAppointments = await Appointment.countDocuments({
    hospital: hospital._id,
    status: 'completed',
  });
  const cancelledAppointments = await Appointment.countDocuments({
    hospital: hospital._id,
    status: 'cancelled',
  });
  const doctorCount = await require('../models/Doctor').countDocuments({ hospital: hospital._id });

  res.status(200).json({
    success: true,
    data: {
      totalAppointments,
      todayAppointments,
      completedAppointments,
      cancelledAppointments,
      doctorCount,
      bedsAvailable: hospital.getTotalAvailableBeds(),
      icuAvailable: hospital.icuBeds.available,
      isEmergencyAvailable: hospital.isEmergencyAvailable,
    },
  });
});

module.exports = {
  getHospitals,
  getHospital,
  createHospitalProfile,
  updateHospitalProfile,
  getNearbyHospitals,
  updateBeds,
  getDepartments,
  getAnalytics,
};

