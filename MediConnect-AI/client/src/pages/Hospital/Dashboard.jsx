import React from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';

const HospitalDashboard = () => {
  const { user } = useSelector((state) => state.auth);

  const stats = [
    { icon: '👨‍⚕️', label: 'Total Doctors', value: '45', color: 'from-blue-500 to-cyan-500' },
    { icon: '📅', label: 'Today\'s Appointments', value: '128', color: 'from-green-500 to-emerald-500' },
    { icon: '🛏️', label: 'Available Beds', value: '23', color: 'from-yellow-500 to-orange-500' },
    { icon: '🚑', label: 'Emergency Cases', value: '5', color: 'from-red-500 to-pink-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-display">
          {user?.name || 'Hospital'} Dashboard 🏥
        </h1>
        <p className="text-gray-600 dark:text-dark-400 mt-1">Manage your hospital operations</p>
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

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 premium-card p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">🏛️ Department Overview</h3>
          <div className="space-y-3">
            {['Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Emergency'].map((dept, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-dark-700 rounded-xl">
                <span className="font-medium text-gray-900 dark:text-white">{dept}</span>
                <div className="flex items-center space-x-4 text-sm">
                  <span className="text-gray-500">12 Doctors</span>
                  <span className="text-green-600">Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="premium-card p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">🛏️ Bed Availability</h3>
          <div className="space-y-4">
            {[
              { type: 'General', total: 200, available: 15 },
              { type: 'ICU', total: 30, available: 5 },
              { type: 'Emergency', total: 20, available: 3 },
            ].map((bed, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-dark-400">{bed.type}</span>
                  <span className="font-medium">{bed.available}/{bed.total}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-dark-600 rounded-full h-2">
                  <div className="bg-primary-500 h-2 rounded-full" style={{ width: `${(bed.available / bed.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HospitalDashboard;
