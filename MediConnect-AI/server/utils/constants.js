/**
 * Application constants
 */

// User roles
const USER_ROLES = {
  PATIENT: 'patient',
  DOCTOR: 'doctor',
  HOSPITAL: 'hospital',
  AMBULANCE: 'ambulance',
  ADMIN: 'admin',
};

// Appointment statuses
const APPOINTMENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
  RESCHEDULED: 'rescheduled',
  NO_SHOW: 'no_show',
};

// Appointment types
const APPOINTMENT_TYPES = {
  CLINIC: 'clinic',
  VIDEO: 'video',
  HOME: 'home',
};

// Payment statuses
const PAYMENT_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded',
};

// Ambulance booking statuses
const AMBULANCE_STATUS = {
  REQUESTED: 'requested',
  ACCEPTED: 'accepted',
  EN_ROUTE: 'en_route',
  ARRIVED: 'arrived',
  TRANSPORTING: 'transporting',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

// Emergency types
const EMERGENCY_TYPES = {
  ACCIDENT: 'accident',
  CARDIAC: 'cardiac',
  BREATHING: 'breathing',
  PREGNANCY: 'pregnancy',
  INJURY: 'injury',
  BURN: 'burn',
  POISONING: 'poisoning',
  STROKE: 'stroke',
  OTHER: 'other',
};

// Health record types
const HEALTH_RECORD_TYPES = {
  HEART_RATE: 'heart_rate',
  BLOOD_PRESSURE: 'blood_pressure',
  OXYGEN_LEVEL: 'oxygen_level',
  BLOOD_SUGAR: 'blood_sugar',
  WEIGHT: 'weight',
  BMI: 'bmi',
  SLEEP_HOURS: 'sleep_hours',
  WATER_INTAKE: 'water_intake',
  TEMPERATURE: 'temperature',
  CHOLESTEROL: 'cholesterol',
};

// Notification types
const NOTIFICATION_TYPES = {
  APPOINTMENT_REMINDER: 'appointment_reminder',
  APPOINTMENT_CONFIRMED: 'appointment_confirmed',
  APPOINTMENT_CANCELLED: 'appointment_cancelled',
  EMERGENCY_ALERT: 'emergency_alert',
  PAYMENT_RECEIVED: 'payment_received',
  AMBULANCE_ASSIGNED: 'ambulance_assigned',
  HEALTH_TIP: 'health_tip',
};

// Specializations
const SPECIALIZATIONS = [
  'Cardiologist',
  'Dermatologist',
  'Endocrinologist',
  'Gastroenterologist',
  'Gynecologist',
  'Neurologist',
  'Ophthalmologist',
  'Orthopedic',
  'Pediatrician',
  'Psychiatrist',
  'Pulmonologist',
  'Radiologist',
  'Surgeon',
  'Urologist',
  'Dentist',
  'ENT Specialist',
  'General Physician',
  'Oncologist',
  'Nephrologist',
  'Rheumatologist',
];

// Blood groups
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// Days of week
const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

// Time slots (30 min intervals)
const TIME_SLOTS = [];
for (let hour = 0; hour < 24; hour++) {
  for (let min = 0; min < 60; min += 30) {
    const start = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
    const endHour = min === 30 ? hour + 1 : hour;
    const endMin = min === 30 ? 0 : 30;
    const end = `${endHour.toString().padStart(2, '0')}:${endMin.toString().padStart(2, '0')}`;
    TIME_SLOTS.push({ start, end });
  }
}

module.exports = {
  USER_ROLES,
  APPOINTMENT_STATUS,
  APPOINTMENT_TYPES,
  PAYMENT_STATUS,
  AMBULANCE_STATUS,
  EMERGENCY_TYPES,
  HEALTH_RECORD_TYPES,
  NOTIFICATION_TYPES,
  SPECIALIZATIONS,
  BLOOD_GROUPS,
  DAYS_OF_WEEK,
  TIME_SLOTS,
};

