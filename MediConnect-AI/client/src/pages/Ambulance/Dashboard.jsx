import React from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AmbulanceDashboard = () => {
  const { user } = useSelector((state) => state.auth);

  const stats = [
    { icon: '🚑', label: 'Active Bookings', value: '3', color: 'from-red-500 to-pink-500' },
    { icon: '✅', label: 'Completed Today', value: '7', color: 'from-green-500 to-emerald-500' },
    { icon: '💰', label: 'Today\'s Earnings', value: '₹4,500', color: 'from-yellow-500 to-orange-500' },
    { icon: '⭐', label: 'Rating', value: '4.7', color: 'from-blue-500 to-cyan-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-display">
          {user?.name || 'Driver'} 🚑
        </h1>
        <p className="text-gray-600 dark:text-dark-400 mt-1">Ambulance Dispatch Dashboard</p>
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
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">🔄 Active Trips</h3>
          <div className="space-y-3">
            {[
              { patient: 'Rahul Kumar', hospital: 'City Medical Center', status: 'en_route', eta: '4 min' },
              { patient: 'Priya Singh', hospital: 'National Healthcare', status: 'arrived', eta: '0 min' },
            ].map((trip, i) => (
              <div key={i} className="p-4 bg-gray-50 dark:bg-dark-700 rounded-xl">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{trip.patient}</p>
                    <p className="text-xs text-gray-500">→ {trip.hospital}</p>
                  </div>
                  <div className="text-right">
                    <span className={`badge ${trip.status === 'en_route' ? 'badge-warning' : 'badge-success'}`}>
                      {trip.status}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">ETA: {trip.eta}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="premium-card p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">⚡ Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/ambulance/tracking" className="p-4 bg-red-50 dark:bg-red-500/10 rounded-xl text-center hover:bg-red-100 transition-all">
              <span className="text-2xl">📍</span>
              <p className="text-sm font-medium mt-1 text-red-700">Live Tracking</p>
            </Link>
            <Link to="/ambulance/bookings" className="p-4 bg-blue-50 dark:bg-blue-500/10 rounded-xl text-center hover:bg-blue-100 transition-all">
              <span className="text-2xl">📋</span>
              <p className="text-sm font-medium mt-1 text-blue-700">View Bookings</p>
            </Link>
            <Link to="/ambulance/earnings" className="p-4 bg-green-50 dark:bg-green-500/10 rounded-xl text-center hover:bg-green-100 transition-all">
              <span className="text-2xl">💰</span>
              <p className="text-sm font-medium mt-1 text-green-700">Earnings</p>
            </Link>
            <Link to="/ambulance/profile" className="p-4 bg-purple-50 dark:bg-purple-500/10 rounded-xl text-center hover:bg-purple-100 transition-all">
              <span className="text-2xl">⚙️</span>
              <p className="text-sm font-medium mt-1 text-purple-700">Profile</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AmbulanceDashboard;
