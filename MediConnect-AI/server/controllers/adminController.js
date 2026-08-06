const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Hospital = require('../models/Hospital');
const Appointment = require('../models/Appointment');
const Payment = require('../models/Payment');
const Ambulance = require('../models/Ambulance');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

/**
 * @desc    Get dashboard stats
 * @route   GET /api/admin/dashboard
 * @access  Private (admin)
 */
const getDashboardStats = catchAsync(async (req, res, next) => {
  const totalUsers = await User.countDocuments();
  const totalDoctors = await Doctor.countDocuments();
  const totalHospitals = await Hospital.countDocuments();
  const totalAppointments = await Appointment.countDocuments();
  const totalAmbulances = await Ambulance.countDocuments();
  
  const recentAppointments = await Appointment.find()
    .populate('patient', 'name email')
    .populate({ path: 'doctor', populate: { path: 'user', select: 'name' } })
    .sort({ createdAt: -1 })
    .limit(10);

  const revenue = await Payment.aggregate([
    { $match: { status: 'completed' } },
    { $group: { _id: null, total: { $sum: '$amount' } } },
  ]);

  const appointmentsByStatus = await Appointment.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  const usersByRole = await User.aggregate([
    { $group: { _id: '$role', count: { $sum: 1 } } },
  ]);

  res.status(200).json({
    success: true,
    data: {
      overview: {
        totalUsers,
        totalDoctors,
        totalHospitals,
        totalAppointments,
        totalAmbulances,
        totalRevenue: revenue[0]?.total || 0,
      },
      appointmentsByStatus,
      usersByRole,
      recentAppointments,
    },
  });
});

/**
 * @desc    Get all users
 * @route   GET /api/admin/users
 * @access  Private (admin)
 */
const getUsers = catchAsync(async (req, res, next) => {
  const { role, isVerified, page = 1, limit = 20, search } = req.query;

  const query = {};
  if (role) query.role = role;
  if (isVerified !== undefined) query.isVerified = isVerified === 'true';
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { phone: { $regex: search, $options: 'i' } },
    ];
  }

  const users = await User.find(query)
    .sort({ createdAt: -1 })
    .skip((parseInt(page) - 1) * parseInt(limit))
    .limit(parseInt(limit));

  const total = await User.countDocuments(query);

  res.status(200).json({
    success: true,
    count: users.length,
    total,
    totalPages: Math.ceil(total / parseInt(limit)),
    currentPage: parseInt(page),
    data: users,
  });
});

/**
 * @desc    Manage user status
 * @route   PUT /api/admin/users/:id/status
 * @access  Private (admin)
 */
const updateUserStatus = catchAsync(async (req, res, next) => {
  const { isActive, isVerified } = req.body;

  const updates = {};
  if (isActive !== undefined) updates.isActive = isActive;
  if (isVerified !== undefined) updates.isVerified = isVerified;

  const user = await User.findByIdAndUpdate(req.params.id, updates, {
    new: true,
  });

  if (!user) {
    return next(new AppError('User not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'User status updated',
    data: user,
  });
});

/**
 * @desc    Verify doctor
 * @route   PUT /api/admin/doctors/:id/verify
 * @access  Private (admin)
 */
const verifyDoctor = catchAsync(async (req, res, next) => {
  const doctor = await Doctor.findByIdAndUpdate(
    req.params.id,
    { isVerified: true },
    { new: true }
  ).populate('user', 'name email');

  if (!doctor) {
    return next(new AppError('Doctor not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Doctor verified successfully',
    data: doctor,
  });
});

/**
 * @desc    Verify hospital
 * @route   PUT /api/admin/hospitals/:id/verify
 * @access  Private (admin)
 */
const verifyHospital = catchAsync(async (req, res, next) => {
  const hospital = await Hospital.findByIdAndUpdate(
    req.params.id,
    { isVerified: true },
    { new: true }
  );

  if (!hospital) {
    return next(new AppError('Hospital not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Hospital verified successfully',
    data: hospital,
  });
});

/**
 * @desc    Get all appointments (admin view)
 * @route   GET /api/admin/appointments
 * @access  Private (admin)
 */
const getAllAppointments = catchAsync(async (req, res, next) => {
  const { status, page = 1, limit = 20 } = req.query;

  const query = {};
  if (status) query.status = status;

  const appointments = await Appointment.find(query)
    .populate('patient', 'name email phone')
    .populate({ path: 'doctor', populate: { path: 'user', select: 'name specialization' } })
    .populate('hospital', 'name')
    .sort({ createdAt: -1 })
    .skip((parseInt(page) - 1) * parseInt(limit))
    .limit(parseInt(limit));

  const total = await Appointment.countDocuments(query);

  res.status(200).json({
    success: true,
    count: appointments.length,
    total,
    totalPages: Math.ceil(total / parseInt(limit)),
    currentPage: parseInt(page),
    data: appointments,
  });
});

/**
 * @desc    Get platform analytics
 * @route   GET /api/admin/analytics
 * @access  Private (admin)
 */
const getAnalytics = catchAsync(async (req, res, next) => {
  const { period = 'month' } = req.query;

  let dateFilter = {};
  const now = new Date();

  if (period === 'week') {
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    dateFilter = { createdAt: { $gte: weekAgo } };
  } else if (period === 'month') {
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    dateFilter = { createdAt: { $gte: monthAgo } };
  } else if (period === 'year') {
    const yearAgo = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
    dateFilter = { createdAt: { $gte: yearAgo } };
  }

  const [
    newUsers,
    newAppointments,
    newPayments,
    topDoctors,
    citiesWithHospitals,
  ] = await Promise.all([
    User.countDocuments(dateFilter),
    Appointment.countDocuments(dateFilter),
    Payment.countDocuments({ ...dateFilter, status: 'completed' }),
    Doctor.find()
      .sort({ patientsTreated: -1 })
      .limit(5)
      .populate('user', 'name'),
    Hospital.distinct('address.city'),
  ]);

  const paymentStats = await Payment.aggregate([
    { $match: { status: 'completed', ...dateFilter } },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
        },
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res.status(200).json({
    success: true,
    data: {
      period,
      newUsers,
      newAppointments,
      completedPayments: newPayments,
      totalRevenue: paymentStats.reduce((acc, curr) => acc + curr.total, 0),
      topDoctors,
      citiesCovered: citiesWithHospitals.length,
      dailyRevenue: paymentStats,
    },
  });
});

module.exports = {
  getDashboardStats,
  getUsers,
  updateUserStatus,
  verifyDoctor,
  verifyHospital,
  getAllAppointments,
  getAnalytics,
};

