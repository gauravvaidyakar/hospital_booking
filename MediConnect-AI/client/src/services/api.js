import axios from 'axios';

/**
 * Axios instance with interceptors for:
 * - Base URL configuration
 * - JWT token injection
 * - Request/response transformation
 * - Error handling
 */

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
  timeout: 30000,
});

// Request interceptor - add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle common errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;

    if (response) {
      // Token expired or invalid
      if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }

      // Server error
      if (response.status >= 500) {
        console.error('Server Error:', response.data);
      }
    } else {
      // Network error
      console.error('Network Error:', error.message);
    }

    return Promise.reject(error);
  }
);

// ==========================================
// AUTH API
// ==========================================
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  googleLogin: (data) => api.post('/auth/google', data),
  verifyOTP: (data) => api.post('/auth/verify-otp', data),
  sendOTP: (data) => api.post('/auth/send-otp', data),
  forgotPassword: (data) => api.post('/auth/forgot-password', data),
  resetPassword: (data) => api.put('/auth/reset-password', data),
  getMe: () => api.get('/auth/me'),
  logout: () => api.get('/auth/logout'),
};

// ==========================================
// USER API
// ==========================================
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  changePassword: (data) => api.put('/users/change-password', data),
  updateLocation: (data) => api.put('/users/location', data),
  deleteAccount: () => api.delete('/users/account'),
};

// ==========================================
// DOCTOR API
// ==========================================
export const doctorAPI = {
  getDoctors: (params) => api.get('/doctors', { params }),
  getDoctor: (id) => api.get(`/doctors/${id}`),
  getNearbyDoctors: (params) => api.get('/doctors/nearby', { params }),
  createProfile: (data) => api.post('/doctors/profile', data),
  updateProfile: (data) => api.put('/doctors/profile', data),
  updateAvailability: (data) => api.put('/doctors/availability', data),
  toggleStatus: (data) => api.put('/doctors/status', data),
  updateLocation: (data) => api.put('/doctors/location', data),
  getPatients: (id) => api.get(`/doctors/${id}/patients`),
};

// ==========================================
// HOSPITAL API
// ==========================================
export const hospitalAPI = {
  getHospitals: (params) => api.get('/hospitals', { params }),
  getHospital: (id) => api.get(`/hospitals/${id}`),
  getNearbyHospitals: (params) => api.get('/hospitals/nearby', { params }),
  createProfile: (data) => api.post('/hospitals/profile', data),
  updateProfile: (data) => api.put('/hospitals/profile', data),
  updateBeds: (data) => api.put('/hospitals/beds', data),
  getDepartments: (id) => api.get(`/hospitals/${id}/departments`),
  getAnalytics: () => api.get('/hospitals/analytics/dashboard'),
};

// ==========================================
// APPOINTMENT API
// ==========================================
export const appointmentAPI = {
  bookAppointment: (data) => api.post('/appointments/book', data),
  getAppointments: (params) => api.get('/appointments', { params }),
  getAppointment: (id) => api.get(`/appointments/${id}`),
  cancelAppointment: (id, data) => api.put(`/appointments/${id}/cancel`, data),
  rescheduleAppointment: (id, data) => api.put(`/appointments/${id}/reschedule`, data),
  updateStatus: (id, data) => api.put(`/appointments/${id}/status`, data),
};

// ==========================================
// REVIEW API
// ==========================================
export const reviewAPI = {
  createReview: (data) => api.post('/reviews', data),
  getReviews: (targetType, targetId, params) =>
    api.get(`/reviews/${targetType}/${targetId}`, { params }),
  updateReview: (id, data) => api.put(`/reviews/${id}`, data),
  deleteReview: (id) => api.delete(`/reviews/${id}`),
  markHelpful: (id) => api.put(`/reviews/${id}/helpful`),
};

// ==========================================
// PAYMENT API
// ==========================================
export const paymentAPI = {
  createOrder: (data) => api.post('/payments/create-order', data),
  verifyPayment: (data) => api.post('/payments/verify', data),
  getPayments: (params) => api.get('/payments', { params }),
  refundPayment: (data) => api.post('/payments/refund', data),
};

// ==========================================
// AMBULANCE API
// ==========================================
export const ambulanceAPI = {
  getNearby: (params) => api.get('/ambulance/nearby', { params }),
  bookAmbulance: (data) => api.post('/ambulance/book', data),
  getBookings: () => api.get('/ambulance/bookings'),
  trackAmbulance: (id) => api.get(`/ambulance/${id}/track`),
  updateStatus: (id, data) => api.put(`/ambulance/${id}/status`, data),
  rateRide: (id, data) => api.post(`/ambulance/${id}/rate`, data),
};

// ==========================================
// EMERGENCY API
// ==========================================
export const emergencyAPI = {
  sosEmergency: (data) => api.post('/emergency/sos', data),
  getNearbyServices: (params) => api.get('/emergency/nearby-services', { params }),
  addContact: (data) => api.post('/emergency/contacts', data),
  getContacts: () => api.get('/emergency/contacts'),
  deleteContact: (id) => api.delete(`/emergency/contacts/${id}`),
};

// ==========================================
// AI API
// ==========================================
export const aiAPI = {
  analyzeSymptoms: (data) => api.post('/ai/analyze-symptoms', data),
  chatWithAI: (data) => api.post('/ai/chat', data),
  recommendSpecialist: (data) => api.post('/ai/recommend-specialist', data),
  getHealthTips: () => api.get('/ai/health-tips'),
};

// ==========================================
// HEALTH API
// ==========================================
export const healthAPI = {
  addRecord: (data) => api.post('/health-records/records', data),
  getRecords: (params) => api.get('/health-records/records', { params }),
  getLatest: () => api.get('/health-records/latest'),
  getAnalytics: (params) => api.get('/health-records/analytics', { params }),
  getSummary: () => api.get('/health-records/summary'),
  deleteRecord: (id) => api.delete(`/health-records/records/${id}`),
  addMedicalRecord: (data) => api.post('/health-records/medical-records', data),
  getMedicalRecords: (params) => api.get('/health-records/medical-records', { params }),
};

// ==========================================
// NOTIFICATION API
// ==========================================
export const notificationAPI = {
  getNotifications: (params) => api.get('/notifications', { params }),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  markAllAsRead: () => api.put('/notifications/read-all'),
  deleteNotification: (id) => api.delete(`/notifications/${id}`),
};

// ==========================================
// ADMIN API
// ==========================================
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUserStatus: (id, data) => api.put(`/admin/users/${id}/status`, data),
  verifyDoctor: (id) => api.put(`/admin/doctors/${id}/verify`),
  verifyHospital: (id) => api.put(`/admin/hospitals/${id}/verify`),
  getAppointments: (params) => api.get('/admin/appointments', { params }),
  getAnalytics: (params) => api.get('/admin/analytics', { params }),
};

export default api;
