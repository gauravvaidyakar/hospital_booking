import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { fetchAppointments } from '../../redux/slices/appointmentSlice';
import { fetchNotifications } from '../../redux/slices/notificationSlice';

const PatientDashboard = () => {
  const dispatch = useDispatch();
  const { appointments, loading } = useSelector((state) => state.appointments);
  const { user } = useSelector((state) => state.auth);
  const { unreadCount } = useSelector((state) => state.notifications);

  useEffect(() => {
    dispatch(fetchAppointments({ limit: 5 }));
    dispatch(fetchNotifications({ limit: 5 }));
  }, [dispatch]);

  const stats = [
    { icon: '📅', label: 'Appointments', value: appointments?.length || 0, color: 'from-blue-500 to-cyan-500' },
    { icon: '🏥', label: 'Saved Doctors', value: '5', color: 'from-green-500 to-emerald-500' },
    { icon: '📋', label: 'Medical Records', value: '12', color: 'from-purple-500 to-violet-500' },
    { icon: '🔔', label: 'Notifications', value: unreadCount, color: 'from-orange-500 to-yellow-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-display">
          Welcome back, {user?.name?.split(' ')[0] || 'Patient'} 👋
        </h1>
        <p className="text-gray-600 dark:text-dark-400 mt-1">Here's your health overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="premium-card p-6"
          >
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-xl mb-3`}>
              {stat.icon}
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            <p className="text-sm text-gray-600 dark:text-dark-400">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="premium-card p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">📅 Recent Appointments</h3>
            <Link to="/patient/appointments" className="text-sm text-primary-600 hover:underline">View All</Link>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => <div key={i} className="skeleton h-16 rounded-xl" />)}
            </div>
          ) : appointments?.length > 0 ? (
            <div className="space-y-3">
              {appointments.slice(0, 3).map((apt) => (
                <div key={apt._id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-dark-700 rounded-xl">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white text-sm">Dr. {apt.doctor?.user?.name}</p>
                    <p className="text-xs text-gray-500">{new Date(apt.date).toLocaleDateString()} - {apt.timeSlot?.start}</p>
                  </div>
                  <span className={`badge ${apt.status === 'confirmed' ? 'badge-success' : apt.status === 'pending' ? 'badge-warning' : 'badge-danger'}`}>
                    {apt.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p className="text-3xl mb-2">📅</p>
              <p>No appointments yet</p>
              <Link to="/doctors" className="btn-primary mt-4 inline-flex text-sm">Book Now</Link>
            </div>
          )}
        </div>

        <div className="premium-card p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">❤️ Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/doctors" className="p-4 bg-primary-50 dark:bg-primary-500/10 rounded-xl text-center hover:bg-primary-100 dark:hover:bg-primary-500/20 transition-all">
              <span className="text-2xl">👨‍⚕️</span>
              <p className="text-sm font-medium mt-1 text-primary-700 dark:text-primary-300">Find Doctors</p>
            </Link>
            <Link to="/appointments/book" className="p-4 bg-green-50 dark:bg-green-500/10 rounded-xl text-center hover:bg-green-100 dark:hover:bg-green-500/20 transition-all">
              <span className="text-2xl">📅</span>
              <p className="text-sm font-medium mt-1 text-green-700 dark:text-green-300">Book Appointment</p>
            </Link>
            <Link to="/ai-assistant" className="p-4 bg-purple-50 dark:bg-purple-500/10 rounded-xl text-center hover:bg-purple-100 dark:hover:bg-purple-500/20 transition-all">
              <span className="text-2xl">🤖</span>
              <p className="text-sm font-medium mt-1 text-purple-700 dark:text-purple-300">AI Assistant</p>
            </Link>
            <Link to="/emergency" className="p-4 bg-red-50 dark:bg-red-500/10 rounded-xl text-center hover:bg-red-100 dark:hover:bg-red-500/20 transition-all">
              <span className="text-2xl">🚑</span>
              <p className="text-sm font-medium mt-1 text-red-700 dark:text-red-300">Emergency</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
