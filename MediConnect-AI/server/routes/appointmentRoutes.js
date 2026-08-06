const express = require('express');
const router = express.Router();
const {
  bookAppointment,
  getAppointments,
  getAppointment,
  cancelAppointment,
  rescheduleAppointment,
  updateAppointmentStatus,
} = require('../controllers/appointmentController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/roleAuth');
const validate = require('../middleware/validate');
const {
  bookAppointmentValidator,
  cancelAppointmentValidator,
  rescheduleAppointmentValidator,
} = require('../validators/appointmentValidator');

// All appointment routes require authentication
router.post('/book', authenticate, authorize('patient'), bookAppointmentValidator, validate, bookAppointment);
router.get('/', authenticate, getAppointments);
router.get('/:id', authenticate, getAppointment);
router.put('/:id/cancel', authenticate, cancelAppointmentValidator, validate, cancelAppointment);
router.put('/:id/reschedule', authenticate, rescheduleAppointmentValidator, validate, rescheduleAppointment);
router.put('/:id/status', authenticate, authorize('doctor', 'hospital'), updateAppointmentStatus);

module.exports = router;

