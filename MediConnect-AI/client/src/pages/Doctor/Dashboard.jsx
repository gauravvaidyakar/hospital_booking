import React from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const DoctorDashboard = () => {
  const { user } = useSelector((state) => state.auth);

  const stats = [
    { icon: '📅', label: 'Today\'s Appointments', value: '8', color: 'from-blue-500 to-cyan-500' },
    { icon: '👥', label: 'Total Patients', value: '234', color: 'from-green-500 to-emerald-500' },
    { icon: '💰', label: 'This Month Earnings', value: '₹45,000', color: 'from-yellow-500 to-orange-500' },
    { icon: '⭐', label: 'Rating', value: '4.8', color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-display">
          Dr. {user?.name} 👨‍⚕️
        </h1>
        <p className="text-gray-600 dark:text-dark-400 mt-1">Manage your practice efficiently</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="premium-card p-6">
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-xl mb-3`}>{stat.icon}</div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            <p className="text-sm text-gray-600 dark:text-dark-400">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="premium-card p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">📅 Today's Schedule</h3>
          <div className="space-y-3">
            {['09:00 AM', '10:30 AM', '11:00 AM', '02:00 PM', '04:30 PM'].map((time, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-dark-700 rounded-xl">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-primary-600 w-20">{time}</span>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white text-sm">Patient {i + 1}</p>
                    <p className="text-xs text-gray-500">Consultation</p>
                  </div>
                </div>
                <span className="badge-success">Confirmed</span>
              </div>
            ))}
          </div>
        </div>

        <div className="premium-card p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">⚡ Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/doctor/schedule" className="p-4 bg-primary-50 dark:bg-primary-500/10 rounded-xl text-center hover:bg-primary-100 transition-all">
              <span className="text-2xl">📋</span>
              <p className="text-sm font-medium mt-1 text-primary-700">Manage Schedule</p>
            </Link>
            <Link to="/doctor/patients" className="p-4 bg-green-50 dark:bg-green-500/10 rounded-xl text-center hover:bg-green-100 transition-all">
              <span className="text-2xl">👥</span>
              <p className="text-sm font-medium mt-1 text-green-700">View Patients</p>
            </Link>
            <Link to="/doctor/video-consult" className="p-4 bg-purple-50 dark:bg-purple-500/10 rounded-xl text-center hover:bg-purple-100 transition-all">
              <span className="text-2xl">🎥</span>
              <p className="text-sm font-medium mt-1 text-purple-700">Start Video Call</p>
            </Link>
            <Link to="/doctor/earnings" className="p-4 bg-yellow-50 dark:bg-yellow-500/10 rounded-xl text-center hover:bg-yellow-100 transition-all">
              <span className="text-2xl">💰</span>
              <p className="text-sm font-medium mt-1 text-yellow-700">Earnings</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
