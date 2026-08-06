const { body } = require('express-validator');

const bookAppointmentValidator = [
  body('doctorId')
    .notEmpty()
    .withMessage('Doctor ID is required')
    .isMongoId()
    .withMessage('Invalid Doctor ID'),
  body('hospitalId')
    .notEmpty()
    .withMessage('Hospital ID is required')
    .isMongoId()
    .withMessage('Invalid Hospital ID'),
  body('date')
    .notEmpty()
    .withMessage('Appointment date is required')
    .isISO8601()
    .withMessage('Invalid date format')
    .custom((value) => {
      const appointmentDate = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (appointmentDate < today) {
        throw new Error('Appointment date cannot be in the past');
      }
      return true;
    }),
  body('timeSlot')
    .notEmpty()
    .withMessage('Time slot is required')
    .isObject()
    .withMessage('Time slot must be an object'),
  body('timeSlot.start')
    .notEmpty()
    .withMessage('Start time is required'),
  body('timeSlot.end')
    .notEmpty()
    .withMessage('End time is required'),
  body('type')
    .optional()
    .isIn(['clinic', 'video', 'home'])
    .withMessage('Invalid appointment type'),
  body('symptoms')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Symptoms description too long'),
];

const cancelAppointmentValidator = [
  body('reason')
    .optional()
    .isLength({ max: 300 })
    .withMessage('Cancellation reason too long'),
];

const rescheduleAppointmentValidator = [
  body('newDate')
    .notEmpty()
    .withMessage('New date is required')
    .isISO8601()
    .withMessage('Invalid date format'),
  body('newTimeSlot')
    .notEmpty()
    .withMessage('New time slot is required'),
];

module.exports = {
  bookAppointmentValidator,
  cancelAppointmentValidator,
  rescheduleAppointmentValidator,
};

