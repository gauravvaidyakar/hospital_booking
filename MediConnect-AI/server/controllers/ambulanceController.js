const Ambulance = require('../models/Ambulance');
const AmbulanceBooking = require('../models/AmbulanceBooking');
const Notification = require('../models/Notification');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

/**
 * @desc    Get nearby ambulances
 * @route   GET /api/ambulance/nearby
 * @access  Public
 */
const getNearbyAmbulances = catchAsync(async (req, res, next) => {
  const { latitude, longitude, maxDistance = 10000 } = req.query;

  if (!latitude || !longitude) {
    return next(new AppError('Location coordinates are required', 400));
  }

  const ambulances = await Ambulance.find({
    currentLocation: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [parseFloat(longitude), parseFloat(latitude)],
        },
        $maxDistance: parseInt(maxDistance),
      },
    },
    isAvailable: true,
    isVerified: true,
    isOnDuty: false,
  }).limit(10);

  // Calculate ETA for each ambulance
  const ambulancesWithETA = ambulances.map((ambulance) => {
    const distance = ambulance.getDistanceTo(
      parseFloat(longitude),
      parseFloat(latitude)
    );
    const etaMinutes = Math.round((distance / 50) * 60); // 50 km/h avg speed

    return {
      ...ambulance.toObject(),
      distance: Math.round(distance * 10) / 10,
      eta: etaMinutes,
    };
  });

  // Sort by distance
  ambulancesWithETA.sort((a, b) => a.distance - b.distance);

  res.status(200).json({
    success: true,
    count: ambulancesWithETA.length,
    data: ambulancesWithETA,
  });
});

/**
 * @desc    Book an ambulance
 * @route   POST /api/ambulance/book
 * @access  Private
 */
const bookAmbulance = catchAsync(async (req, res, next) => {
  const {
    ambulanceId,
    pickupAddress,
    pickupLatitude,
    pickupLongitude,
    emergencyType,
    description,
    hospitalId,
    isEmergency,
  } = req.body;

  const ambulance = await Ambulance.findById(ambulanceId);
  if (!ambulance) {
    return next(new AppError('Ambulance not found', 404));
  }

  if (!ambulance.isAvailable || ambulance.isOnDuty) {
    return next(new AppError('Ambulance is currently unavailable', 400));
  }

  // Calculate distance and ETA
  const distance = ambulance.getDistanceTo(pickupLongitude, pickupLatitude);
  const etaMinutes = Math.round((distance / 50) * 60);

  const booking = await AmbulanceBooking.create({
    patient: req.userId,
    ambulance: ambulanceId,
    hospital: hospitalId,
    pickupLocation: {
      address: pickupAddress,
      type: 'Point',
      coordinates: [parseFloat(pickupLongitude), parseFloat(pickupLatitude)],
    },
    emergencyType: emergencyType || 'other',
    description,
    estimatedArrival: new Date(Date.now() + etaMinutes * 60 * 1000),
    distance: Math.round(distance * 10) / 10,
    estimatedFare: Math.round(distance * 15), // ₹15 per km
    isEmergency: isEmergency || false,
    sosAlert: isEmergency || false,
  });

  // Update ambulance status
  ambulance.isAvailable = false;
  ambulance.isOnDuty = true;
  await ambulance.save();

  // Notify driver
  await Notification.create({
    user: ambulance.driver,
    type: 'ambulance_assigned',
    title: 'New Booking',
    message: `Emergency booking at ${pickupAddress}. ETA: ${etaMinutes} mins`,
    priority: 'high',
    data: { bookingId: booking._id },
  });

  // Populate booking data
  await booking.populate([
    { path: 'patient', select: 'name phone profileImage' },
    { path: 'ambulance', populate: { path: 'driver', select: 'name phone' } },
    { path: 'hospital', select: 'name address phone' },
  ]);

  res.status(201).json({
    success: true,
    message: 'Ambulance booked successfully',
    data: booking,
  });
});

/**
 * @desc    Update ambulance booking status
 * @route   PUT /api/ambulance/:id/status
 * @access  Private (driver)
 */
const updateBookingStatus = catchAsync(async (req, res, next) => {
  const { status, currentLatitude, currentLongitude } = req.body;

  const booking = await AmbulanceBooking.findById(req.params.id);
  if (!booking) {
    return next(new AppError('Booking not found', 404));
  }

  booking.status = status;

  if (status === 'en_route' && currentLatitude && currentLongitude) {
    // Update ambulance location
    await Ambulance.findByIdAndUpdate(booking.ambulance, {
      currentLocation: {
        type: 'Point',
        coordinates: [currentLongitude, currentLatitude],
      },
    });
  }

  if (status === 'completed') {
    booking.completedAt = new Date();
    // Release ambulance
    await Ambulance.findByIdAndUpdate(booking.ambulance, {
      isAvailable: true,
      isOnDuty: false,
    });
  }

  if (status === 'cancelled') {
    booking.cancelledAt = new Date();
    booking.cancellationReason = req.body.reason || 'Cancelled';
    // Release ambulance
    await Ambulance.findByIdAndUpdate(booking.ambulance, {
      isAvailable: true,
      isOnDuty: false,
    });
  }

  await booking.save();

  res.status(200).json({
    success: true,
    message: `Booking ${status}`,
    data: booking,
  });
});

/**
 * @desc    Get user's ambulance bookings
 * @route   GET /api/ambulance/bookings
 * @access  Private
 */
const getBookings = catchAsync(async (req, res, next) => {
  let query = {};

  if (req.userRole === 'patient') {
    query.patient = req.userId;
  } else if (req.userRole === 'ambulance') {
    const ambulance = await Ambulance.findOne({ driver: req.userId });
    if (ambulance) query.ambulance = ambulance._id;
  }

  const bookings = await AmbulanceBooking.find(query)
    .populate('patient', 'name phone profileImage')
    .populate({
      path: 'ambulance',
      populate: { path: 'driver', select: 'name phone' },
    })
    .populate('hospital', 'name address')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: bookings.length,
    data: bookings,
  });
});

/**
 * @desc    Track ambulance (live location)
 * @route   GET /api/ambulance/:id/track
 * @access  Private
 */
const trackAmbulance = catchAsync(async (req, res, next) => {
  const booking = await AmbulanceBooking.findById(req.params.id)
    .populate('ambulance', 'driverName driverPhone vehicleNumber currentLocation')
    .populate('patient', 'name phone');

  if (!booking) {
    return next(new AppError('Booking not found', 404));
  }

  const ambulance = await Ambulance.findById(booking.ambulance).select(
    'currentLocation driverName driverPhone vehicleNumber'
  );

  res.status(200).json({
    success: true,
    data: {
      booking: {
        status: booking.status,
        estimatedArrival: booking.estimatedArrival,
        pickupLocation: booking.pickupLocation,
        dropLocation: booking.dropLocation,
      },
      ambulance: ambulance ? {
        driverName: ambulance.driverName,
        driverPhone: ambulance.driverPhone,
        vehicleNumber: ambulance.vehicleNumber,
        currentLocation: ambulance.currentLocation,
      } : null,
    },
  });
});

/**
 * @desc    Rate ambulance ride
 * @route   POST /api/ambulance/:id/rate
 * @access  Private
 */
const rateRide = catchAsync(async (req, res, next) => {
  const { rating } = req.body;

  const booking = await AmbulanceBooking.findByIdAndUpdate(
    req.params.id,
    { driverRating: rating },
    { new: true }
  );

  if (!booking) {
    return next(new AppError('Booking not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Rating submitted',
  });
});

module.exports = {
  getNearbyAmbulances,
  bookAmbulance,
  updateBookingStatus,
  getBookings,
  trackAmbulance,
  rateRide,
};

