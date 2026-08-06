const Hospital = require('../models/Hospital');
const Ambulance = require('../models/Ambulance');
const AmbulanceBooking = require('../models/AmbulanceBooking');
const Notification = require('../models/Notification');
const EmergencyContact = require('../models/EmergencyContact');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');
const { sendEmergencyAlert } = require('../services/emailService');
const { sendEmergencyAlertSMS } = require('../services/smsService');

/**
 * @desc    SOS Emergency Alert
 * @route   POST /api/emergency/sos
 * @access  Private
 */
const sosEmergency = catchAsync(async (req, res, next) => {
  const {
    latitude,
    longitude,
    address,
    emergencyType,
    description,
  } = req.body;

  if (!latitude || !longitude) {
    return next(new AppError('Location is required for emergency', 400));
  }

  // 1. Find nearest hospital with emergency services
  const nearestHospital = await Hospital.findOne({
    location: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [parseFloat(longitude), parseFloat(latitude)],
        },
      },
    },
    isEmergencyAvailable: true,
    isVerified: true,
  }).select('name address phone location bedsAvailable.emergency');

  // 2. Find nearest available ambulance
  const nearestAmbulance = await Ambulance.findOne({
    currentLocation: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [parseFloat(longitude), parseFloat(latitude)],
        },
      },
    },
    isAvailable: true,
    isVerified: true,
  }).select('driverName driverPhone vehicleNumber currentLocation');

  // 3. Get emergency contacts
  const emergencyContacts = await EmergencyContact.find({
    user: req.userId,
    isNotified: true,
  });

  // 4. Create ambulance booking if ambulance found
  let booking = null;
  if (nearestAmbulance) {
    const distance = nearestAmbulance.getDistanceTo(
      parseFloat(longitude),
      parseFloat(latitude)
    );
    const etaMinutes = Math.round((distance / 60) * 60); // Emergency speed

    booking = await AmbulanceBooking.create({
      patient: req.userId,
      ambulance: nearestAmbulance._id,
      hospital: nearestHospital?._id,
      pickupLocation: {
        address: address || 'Emergency Pickup',
        type: 'Point',
        coordinates: [parseFloat(longitude), parseFloat(latitude)],
      },
      emergencyType: emergencyType || 'other',
      description:
        description || 'SOS Emergency - Immediate assistance required',
      estimatedArrival: new Date(Date.now() + etaMinutes * 60 * 1000),
      distance: Math.round(distance * 10) / 10,
      isEmergency: true,
      sosAlert: true,
      status: 'requested',
    });

    // Update ambulance availability
    nearestAmbulance.isAvailable = false;
    nearestAmbulance.isOnDuty = true;
    await nearestAmbulance.save();
  }

  // 5. Send emergency notifications
  // Notify emergency contacts
  for (const contact of emergencyContacts) {
    await sendEmergencyAlert(contact.email || req.user.email, {
      patientName: req.user.name,
      location: address || `${latitude}, ${longitude}`,
      emergencyType: emergencyType || 'Unknown',
    });

    await sendEmergencyAlertSMS(contact.phone, {
      patientName: req.user.name,
      emergencyType: emergencyType || 'Unknown',
    });
  }

  // Notify hospital
  if (nearestHospital) {
    await Notification.create({
      user: nearestHospital.user,
      type: 'emergency_alert',
      title: '🚨 Emergency Case Incoming',
      message: `Emergency patient at ${address || `${latitude}, ${longitude}`}. Type: ${emergencyType || 'Unknown'}`,
      priority: 'critical',
      data: {
        patientId: req.userId,
        patientName: req.user.name,
        location: { latitude, longitude },
        ambulanceId: nearestAmbulance?._id,
      },
    });
  }

  // Create in-app notification for user
  await Notification.create({
    user: req.userId,
    type: 'emergency_alert',
    title: '🚨 Emergency Alert Sent',
    message: `Help is on the way${nearestAmbulance ? '. Ambulance dispatched.' : '. Please call emergency services immediately.'}`,
    priority: 'critical',
  });

  res.status(200).json({
    success: true,
    message: 'Emergency alert sent',
    data: {
      ambulanceBooked: !!booking,
      nearestHospital: nearestHospital
        ? {
            name: nearestHospital.name,
            address: nearestHospital.address,
            phone: nearestHospital.phone,
          }
        : null,
      nearestAmbulance: nearestAmbulance
        ? {
            driverName: nearestAmbulance.driverName,
            driverPhone: nearestAmbulance.driverPhone,
            vehicleNumber: nearestAmbulance.vehicleNumber,
            eta: booking
              ? Math.round(
                  ((booking.estimatedArrival - new Date()) / 1000 / 60)
                )
              : null,
          }
        : null,
      emergencyContactsNotified: emergencyContacts.length,
      bookingId: booking?._id,
    },
  });
});

/**
 * @desc    Get nearby emergency services
 * @route   GET /api/emergency/nearby-services
 * @access  Public
 */
const getNearbyServices = catchAsync(async (req, res, next) => {
  const { latitude, longitude } = req.query;

  if (!latitude || !longitude) {
    return next(new AppError('Location is required', 400));
  }

  // Find nearby hospitals with emergency
  const nearbyHospitals = await Hospital.find({
    location: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [parseFloat(longitude), parseFloat(latitude)],
        },
        $maxDistance: 10000, // 10km
      },
    },
    isEmergencyAvailable: true,
    isVerified: true,
  })
    .select('name address phone location bedsAvailable.emergency')
    .limit(5);

  // Find nearby ambulances
  const nearbyAmbulances = await Ambulance.find({
    currentLocation: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [parseFloat(longitude), parseFloat(latitude)],
        },
        $maxDistance: 10000,
      },
    },
    isAvailable: true,
    isVerified: true,
  })
    .select('driverName vehicleNumber currentLocation')
    .limit(5);

  res.status(200).json({
    success: true,
    data: {
      hospitals: nearbyHospitals,
      ambulances: nearbyAmbulances,
    },
  });
});

/**
 * @desc    Add emergency contact
 * @route   POST /api/emergency/contacts
 * @access  Private
 */
const addEmergencyContact = catchAsync(async (req, res, next) => {
  const { name, phone, relationship, email, isPrimary } = req.body;

  const contact = await EmergencyContact.create({
    user: req.userId,
    name,
    phone,
    relationship,
    email,
    isPrimary: isPrimary || false,
  });

  res.status(201).json({
    success: true,
    message: 'Emergency contact added',
    data: contact,
  });
});

/**
 * @desc    Get emergency contacts
 * @route   GET /api/emergency/contacts
 * @access  Private
 */
const getEmergencyContacts = catchAsync(async (req, res, next) => {
  const contacts = await EmergencyContact.find({ user: req.userId }).sort({
    priority: 1,
  });

  res.status(200).json({
    success: true,
    count: contacts.length,
    data: contacts,
  });
});

/**
 * @desc    Delete emergency contact
 * @route   DELETE /api/emergency/contacts/:id
 * @access  Private
 */
const deleteEmergencyContact = catchAsync(async (req, res, next) => {
  const contact = await EmergencyContact.findOneAndDelete({
    _id: req.params.id,
    user: req.userId,
  });

  if (!contact) {
    return next(new AppError('Contact not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Emergency contact deleted',
  });
});

module.exports = {
  sosEmergency,
  getNearbyServices,
  addEmergencyContact,
  getEmergencyContacts,
  deleteEmergencyContact,
};

