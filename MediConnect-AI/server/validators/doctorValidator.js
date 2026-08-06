const { body } = require('express-validator');

const createDoctorProfileValidator = [
  body('hospitalId')
    .notEmpty()
    .withMessage('Hospital ID is required')
    .isMongoId()
    .withMessage('Invalid Hospital ID'),
  body('specialization')
    .trim()
    .notEmpty()
    .withMessage('Specialization is required'),
  body('experience')
    .notEmpty()
    .withMessage('Experience is required')
    .isInt({ min: 0 })
    .withMessage('Experience must be a positive number'),
  body('consultationFee')
    .notEmpty()
    .withMessage('Consultation fee is required')
    .isFloat({ min: 0 })
    .withMessage('Fee must be a positive number'),
  body('licenseNumber')
    .trim()
    .notEmpty()
    .withMessage('License number is required'),
  body('qualifications')
    .isArray({ min: 1 })
    .withMessage('At least one qualification is required'),
  body('qualifications.*.degree')
    .trim()
    .notEmpty()
    .withMessage('Degree is required'),
  body('qualifications.*.institution')
    .trim()
    .notEmpty()
    .withMessage('Institution is required'),
  body('qualifications.*.year')
    .isInt({ min: 1950, max: 2100 })
    .withMessage('Invalid year'),
  body('languages')
    .optional()
    .isArray()
    .withMessage('Languages must be an array'),
];

const updateAvailabilityValidator = [
  body('availability')
    .isArray({ min: 1 })
    .withMessage('Availability is required'),
  body('availability.*.day')
    .notEmpty()
    .withMessage('Day is required')
    .isIn(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])
    .withMessage('Invalid day'),
  body('availability.*.startTime')
    .notEmpty()
    .withMessage('Start time is required'),
  body('availability.*.endTime')
    .notEmpty()
    .withMessage('End time is required'),
];

module.exports = {
  createDoctorProfileValidator,
  updateAvailabilityValidator,
};

