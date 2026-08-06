const Doctor = require('../models/Doctor');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');
const { paginateResults } = require('../utils/helpers');

/**
 * @desc    Get all doctors with filters
 * @route   GET /api/doctors
 * @access  Public
 */
const getDoctors = catchAsync(async (req, res, next) => {
  const {
    page,
    limit,
    specialization,
    city,
    hospital,
    minRating,
    maxFee,
    minExperience,
    search,
    available,
    sort,
  } = req.query;

  // Build query
  const query = { isVerified: true };

  if (specialization) {
    query.specialization = { $regex: specialization, $options: 'i' };
  }

  if (city) {
    query['user'] = {
      $in: await User.find({ 'address.city': { $regex: city, $options: 'i' } }).distinct('_id'),
    };
  }

  if (hospital) {
    query.hospital = hospital;
  }

  if (minRating) {
    query.ratings = { $gte: parseFloat(minRating) };
  }

  if (maxFee) {
    query.consultationFee = { $lte: parseFloat(maxFee) };
  }

  if (minExperience) {
    query.experience = { $gte: parseInt(minExperience) };
  }

  if (available === 'true') {
    query.isAvailable = true;
  }

  if (search) {
    query.$or = [
      { specialization: { $regex: search, $options: 'i' } },
      { bio: { $regex: search, $options: 'i' } },
    ];
  }

  // Sorting
  let sortOption = { ratings: -1 };
  if (sort === 'experience') sortOption = { experience: -1 };
  if (sort === 'fee_low') sortOption = { consultationFee: 1 };
  if (sort === 'fee_high') sortOption = { consultationFee: -1 };
  if (sort === 'name') sortOption = { 'user.name': 1 };

  const result = await paginateResults(
    Doctor,
    query,
    parseInt(page) || 1,
    parseInt(limit) || 10,
    'user hospital'
  );

  res.status(200).json(result);
});

/**
 * @desc    Get single doctor
 * @route   GET /api/doctors/:id
 * @access  Public
 */
const getDoctor = catchAsync(async (req, res, next) => {
  const doctor = await Doctor.findById(req.params.id)
    .populate('user', 'name email phone profileImage address')
    .populate('hospital', 'name address phone images');

  if (!doctor) {
    return next(new AppError('Doctor not found', 404));
  }

  res.status(200).json({
    success: true,
    data: doctor,
  });
});

/**
 * @desc    Create/Update doctor profile
 * @route   POST /api/doctors/profile
 * @access  Private (doctor)
 */
const createDoctorProfile = catchAsync(async (req, res, next) => {
  const existingDoctor = await Doctor.findOne({ user: req.userId });

  if (existingDoctor) {
    return next(new AppError('Doctor profile already exists', 400));
  }

  const doctorData = {
    user: req.userId,
    hospital: req.body.hospitalId,
    specialization: req.body.specialization,
    experience: req.body.experience,
    consultationFee: req.body.consultationFee,
    licenseNumber: req.body.licenseNumber,
    qualifications: req.body.qualifications,
    languages: req.body.languages,
    bio: req.body.bio,
    services: req.body.services || ['clinic_visit', 'video_consultation'],
  };

  const doctor = await Doctor.create(doctorData);

  res.status(201).json({
    success: true,
    message: 'Doctor profile created',
    data: doctor,
  });
});

/**
 * @desc    Update doctor profile
 * @route   PUT /api/doctors/profile
 * @access  Private (doctor)
 */
const updateDoctorProfile = catchAsync(async (req, res, next) => {
  const allowedUpdates = [
    'specialization',
    'experience',
    'consultationFee',
    'qualifications',
    'languages',
    'bio',
    'services',
    'certificates',
  ];

  const updates = {};
  allowedUpdates.forEach((field) => {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  });

  const doctor = await Doctor.findOneAndUpdate(
    { user: req.userId },
    updates,
    { new: true, runValidators: true }
  ).populate('user', 'name email phone profileImage')
   .populate('hospital', 'name');

  if (!doctor) {
    return next(new AppError('Doctor profile not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Profile updated',
    data: doctor,
  });
});

/**
 * @desc    Update availability
 * @route   PUT /api/doctors/availability
 * @access  Private (doctor)
 */
const updateAvailability = catchAsync(async (req, res, next) => {
  const { availability } = req.body;

  const doctor = await Doctor.findOneAndUpdate(
    { user: req.userId },
    { availability },
    { new: true, runValidators: true }
  );

  if (!doctor) {
    return next(new AppError('Doctor profile not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Availability updated',
    data: doctor.availability,
  });
});

/**
 * @desc    Toggle online/offline status
 * @route   PUT /api/doctors/status
 * @access  Private (doctor)
 */
const toggleStatus = catchAsync(async (req, res, next) => {
  const { isAvailable, isOnline } = req.body;

  const doctor = await Doctor.findOneAndUpdate(
    { user: req.userId },
    { isAvailable, isOnline },
    { new: true }
  );

  res.status(200).json({
    success: true,
    message: `Status updated: ${isAvailable ? 'Available' : 'Unavailable'}`,
    isAvailable: doctor.isAvailable,
    isOnline: doctor.isOnline,
  });
});

/**
 * @desc    Update live location
 * @route   PUT /api/doctors/location
 * @access  Private (doctor)
 */
const updateLocation = catchAsync(async (req, res, next) => {
  const { latitude, longitude } = req.body;

  const doctor = await Doctor.findOneAndUpdate(
    { user: req.userId },
    {
      currentLocation: {
        type: 'Point',
        coordinates: [longitude, latitude],
      },
    },
    { new: true }
  );

  res.status(200).json({
    success: true,
    message: 'Location updated',
    location: doctor.currentLocation,
  });
});

/**
 * @desc    Get nearby doctors
 * @route   GET /api/doctors/nearby
 * @access  Public
 */
const getNearbyDoctors = catchAsync(async (req, res, next) => {
  const { latitude, longitude, maxDistance = 5000 } = req.query;

  if (!latitude || !longitude) {
    return next(new AppError('Latitude and longitude are required', 400));
  }

  const doctors = await Doctor.find({
    isAvailable: true,
    isVerified: true,
  })
    .populate({
      path: 'user',
      match: {
        location: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [parseFloat(longitude), parseFloat(latitude)],
            },
            $maxDistance: parseInt(maxDistance),
          },
        },
      },
      select: 'name email phone profileImage location',
    })
    .populate('hospital', 'name address')
    .limit(20);

  // Filter out doctors without nearby user
  const nearbyDoctors = doctors.filter((doc) => doc.user);

  res.status(200).json({
    success: true,
    count: nearbyDoctors.length,
    data: nearbyDoctors,
  });
});

/**
 * @desc    Get doctor's patients
 * @route   GET /api/doctors/patients
 * @access  Private (doctor)
 */
const getPatients = catchAsync(async (req, res, next) => {
  const Appointment = require('../models/Appointment');

  const appointments = await Appointment.find({
    doctor: req.params.id || (await Doctor.findOne({ user: req.userId }))._id,
  })
    .populate('patient', 'name email phone profileImage')
    .sort({ date: -1 });

  // Get unique patients
  const patients = [];
  const patientIds = new Set();
  appointments.forEach((apt) => {
    if (apt.patient && !patientIds.has(apt.patient._id.toString())) {
      patientIds.add(apt.patient._id.toString());
      patients.push(apt.patient);
    }
  });

  res.status(200).json({
    success: true,
    count: patients.length,
    data: patients,
  });
});

module.exports = {
  getDoctors,
  getDoctor,
  createDoctorProfile,
  updateDoctorProfile,
  updateAvailability,
  toggleStatus,
  updateLocation,
  getNearbyDoctors,
  getPatients,
};

