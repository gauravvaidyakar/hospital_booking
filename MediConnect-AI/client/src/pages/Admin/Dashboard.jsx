import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const stats = [
    { icon: '👥', label: 'Total Users', value: '50,234', color: 'from-blue-500 to-cyan-500' },
    { icon: '👨‍⚕️', label: 'Doctors', value: '2,456', color: 'from-green-500 to-emerald-500' },
    { icon: '🏥', label: 'Hospitals', value: '1,234', color: 'from-purple-500 to-violet-500' },
    { icon: '📅', label: 'Appointments', value: '12,890', color: 'from-yellow-500 to-orange-500' },
    { icon: '💰', label: 'Revenue (Month)', value: '₹15.2L', color: 'from-pink-500 to-rose-500' },
    { icon: '🚑', label: 'Ambulance Trips', value: '5,678', color: 'from-red-500 to-orange-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-display">
          Admin Dashboard ⚙️
        </h1>
        <p className="text-gray-600 dark:text-dark-400 mt-1">Full platform management & analytics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="premium-card p-4">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-lg mb-2`}>{stat.icon}</div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            <p className="text-xs text-gray-600 dark:text-dark-400">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="premium-card p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">📊 Platform Analytics</h3>
          <div className="space-y-4">
            {[
              { label: 'New Users (Today)', value: 234, total: 1000 },
              { label: 'Appointments (Today)', value: 567, total: 1000 },
              { label: 'Revenue Target', value: 75, total: 100 },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-dark-400">{item.label}</span>
                  <span className="font-medium">{item.value}{item.total > 100 ? '' : '%'}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-dark-600 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-primary-500 to-accent-500 h-2.5 rounded-full" style={{ width: `${(item.value / item.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="premium-card p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">⚡ Quick Management</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/admin/users" className="p-4 bg-blue-50 dark:bg-blue-500/10 rounded-xl text-center hover:bg-blue-100 transition-all">
              <span className="text-2xl">👥</span>
              <p className="text-sm font-medium mt-1 text-blue-700">Manage Users</p>
            </Link>
            <Link to="/admin/doctors" className="p-4 bg-green-50 dark:bg-green-500/10 rounded-xl text-center hover:bg-green-100 transition-all">
              <span className="text-2xl">👨‍⚕️</span>
              <p className="text-sm font-medium mt-1 text-green-700">Verify Doctors</p>
            </Link>
            <Link to="/admin/hospitals" className="p-4 bg-purple-50 dark:bg-purple-500/10 rounded-xl text-center hover:bg-purple-100 transition-all">
              <span className="text-2xl">🏥</span>
              <p className="text-sm font-medium mt-1 text-purple-700">Manage Hospitals</p>
            </Link>
            <Link to="/admin/analytics" className="p-4 bg-yellow-50 dark:bg-yellow-500/10 rounded-xl text-center hover:bg-yellow-100 transition-all">
              <span className="text-2xl">📈</span>
              <p className="text-sm font-medium mt-1 text-yellow-700">Analytics</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
