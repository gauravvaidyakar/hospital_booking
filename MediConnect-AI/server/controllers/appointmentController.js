const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const Hospital = require('../models/Hospital');
const Payment = require('../models/Payment');
const Notification = require('../models/Notification');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');
const { sendAppointmentConfirmation } = require('../services/emailService');
const { createOrder } = require('../services/paymentService');

/**
 * @desc    Book an appointment
 * @route   POST /api/appointments/book
 * @access  Private (patient)
 */
const bookAppointment = catchAsync(async (req, res, next) => {
  const { doctorId, hospitalId, date, timeSlot, type, symptoms } = req.body;

  // Validate doctor
  const doctor = await Doctor.findById(doctorId).populate('user', 'name email');
  if (!doctor) {
    return next(new AppError('Doctor not found', 404));
  }

  // Validate hospital
  const hospital = await Hospital.findById(hospitalId);
  if (!hospital) {
    return next(new AppError('Hospital not found', 404));
  }

  // Check if doctor is available
  if (!doctor.isAvailable) {
    return next(new AppError('Doctor is currently unavailable', 400));
  }

  // Check for double booking
  const existingAppointment = await Appointment.findOne({
    doctor: doctorId,
    date: new Date(date),
    'timeSlot.start': timeSlot.start,
    'timeSlot.end': timeSlot.end,
    status: { $nin: ['cancelled', 'completed'] },
  });

  if (existingAppointment) {
    return next(new AppError('This time slot is already booked', 400));
  }

  // Create appointment
  const appointment = await Appointment.create({
    patient: req.userId,
    doctor: doctorId,
    hospital: hospitalId,
    date: new Date(date),
    timeSlot,
    type: type || 'clinic',
    symptoms,
  });

  // Create payment order
  const paymentResult = await createOrder(
    doctor.consultationFee,
    'INR',
    `APT-${appointment._id}`
  );

  if (paymentResult.success) {
    const payment = await Payment.create({
      appointment: appointment._id,
      user: req.userId,
      amount: doctor.consultationFee,
      currency: 'INR',
      razorpayOrderId: paymentResult.orderId,
      status: 'pending',
    });

    appointment.payment = payment._id;
    await appointment.save();
  }

  // Populate data
  await appointment.populate([
    { path: 'patient', select: 'name email phone' },
    { path: 'doctor', populate: { path: 'user', select: 'name' } },
    { path: 'hospital', select: 'name address' },
  ]);

  // Send confirmation email
  await sendAppointmentConfirmation(req.user.email || req.userId, {
    patientName: req.user.name,
    doctorName: doctor.user?.name || 'Doctor',
    hospitalName: hospital.name,
    date: date,
    timeSlot: `${timeSlot.start} - ${timeSlot.end}`,
    type,
  });

  // Create notification
  await Notification.create({
    user: req.userId,
    type: 'appointment_confirmed',
    title: 'Appointment Booked',
    message: `Appointment with Dr. ${doctor.user?.name || 'Doctor'} on ${new Date(date).toLocaleDateString()} at ${timeSlot.start}`,
    priority: 'medium',
  });

  res.status(201).json({
    success: true,
    message: 'Appointment booked successfully',
    data: appointment,
    payment: paymentResult.success ? { orderId: paymentResult.orderId, amount: doctor.consultationFee } : null,
  });
});

/**
 * @desc    Get user's appointments
 * @route   GET /api/appointments
 * @access  Private
 */
const getAppointments = catchAsync(async (req, res, next) => {
  const { status, type, page = 1, limit = 10 } = req.query;

  let query = {};

  // Filter based on role
  if (req.userRole === 'patient') {
    query.patient = req.userId;
  } else if (req.userRole === 'doctor') {
    const doctor = await Doctor.findOne({ user: req.userId });
    if (doctor) query.doctor = doctor._id;
  } else if (req.userRole === 'hospital') {
    const hospital = await Hospital.findOne({ user: req.userId });
    if (hospital) query.hospital = hospital._id;
  } else if (req.userRole === 'admin') {
    // Admin sees all
  }

  if (status) query.status = status;
  if (type) query.type = type;

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const appointments = await Appointment.find(query)
    .populate('patient', 'name email phone profileImage')
    .populate({
      path: 'doctor',
      populate: { path: 'user', select: 'name specialization profileImage' },
    })
    .populate('hospital', 'name address phone images')
    .populate('payment')
    .sort({ date: -1 })
    .skip(skip)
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
 * @desc    Get single appointment
 * @route   GET /api/appointments/:id
 * @access  Private
 */
const getAppointment = catchAsync(async (req, res, next) => {
  const appointment = await Appointment.findById(req.params.id)
    .populate('patient', 'name email phone profileImage')
    .populate({
      path: 'doctor',
      populate: { path: 'user', select: 'name specialization profileImage' },
    })
    .populate('hospital', 'name address phone images')
    .populate('payment');

  if (!appointment) {
    return next(new AppError('Appointment not found', 404));
  }

  res.status(200).json({
    success: true,
    data: appointment,
  });
});

/**
 * @desc    Cancel appointment
 * @route   PUT /api/appointments/:id/cancel
 * @access  Private
 */
const cancelAppointment = catchAsync(async (req, res, next) => {
  const appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    return next(new AppError('Appointment not found', 404));
  }

  if (!appointment.canCancel()) {
    return next(
      new AppError(
        'Cannot cancel appointment less than 4 hours before the scheduled time',
        400
      )
    );
  }

  appointment.status = 'cancelled';
  appointment.cancellationReason = req.body.reason || 'Cancelled by user';
  await appointment.save();

  // Process refund if payment was completed
  if (appointment.payment) {
    const payment = await Payment.findById(appointment.payment);
    if (payment && payment.status === 'completed') {
      // Refund logic here
      payment.status = 'refunded';
      await payment.save();
    }
  }

  // Notify doctor
  await Notification.create({
    user: appointment.doctor,
    type: 'appointment_cancelled',
    title: 'Appointment Cancelled',
    message: `Appointment has been cancelled`,
    priority: 'medium',
  });

  res.status(200).json({
    success: true,
    message: 'Appointment cancelled successfully',
    data: appointment,
  });
});

/**
 * @desc    Reschedule appointment
 * @route   PUT /api/appointments/:id/reschedule
 * @access  Private
 */
const rescheduleAppointment = catchAsync(async (req, res, next) => {
  const { newDate, newTimeSlot } = req.body;

  const appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    return next(new AppError('Appointment not found', 404));
  }

  if (!appointment.canReschedule()) {
    return next(new AppError('Cannot reschedule appointment at this time', 400));
  }

  // Check for double booking
  const conflict = await Appointment.findOne({
    doctor: appointment.doctor,
    date: new Date(newDate),
    'timeSlot.start': newTimeSlot.start,
    status: { $nin: ['cancelled', 'completed'] },
    _id: { $ne: appointment._id },
  });

  if (conflict) {
    return next(new AppError('This time slot is already booked', 400));
  }

  appointment.date = new Date(newDate);
  appointment.timeSlot = newTimeSlot;
  appointment.status = 'rescheduled';
  await appointment.save();

  res.status(200).json({
    success: true,
    message: 'Appointment rescheduled',
    data: appointment,
  });
});

/**
 * @desc    Update appointment status (doctor/hospital)
 * @route   PUT /api/appointments/:id/status
 * @access  Private (doctor/hospital)
 */
const updateAppointmentStatus = catchAsync(async (req, res, next) => {
  const { status, notes } = req.body;

  const appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    return next(new AppError('Appointment not found', 404));
  }

  appointment.status = status;
  if (notes) appointment.notes = notes;

  if (status === 'completed') {
    await Notification.create({
      user: appointment.patient,
      type: 'appointment_confirmed',
      title: 'Appointment Completed',
      message: 'Your appointment has been completed. Check your reports.',
      priority: 'low',
    });
  }

  await appointment.save();

  res.status(200).json({
    success: true,
    message: `Appointment ${status}`,
    data: appointment,
  });
});

module.exports = {
  bookAppointment,
  getAppointments,
  getAppointment,
  cancelAppointment,
  rescheduleAppointment,
  updateAppointmentStatus,
};

