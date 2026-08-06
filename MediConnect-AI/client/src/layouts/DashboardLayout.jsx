import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { logout } from '../redux/slices/authSlice';
import { toggleSidebar, selectSidebarOpen } from '../redux/slices/uiSlice';

const sidebarItems = {
  patient: [
    { icon: '📊', label: 'Dashboard', path: '/patient/dashboard' },
    { icon: '📅', label: 'Appointments', path: '/patient/appointments' },
    { icon: '🏥', label: 'Medical History', path: '/patient/medical-history' },
    { icon: '📋', label: 'Health Reports', path: '/patient/health-reports' },
    { icon: '❤️', label: 'Saved Doctors', path: '/patient/saved-doctors' },
    { icon: '🚑', label: 'Emergency Contacts', path: '/patient/emergency-contacts' },
    { icon: '💳', label: 'Payments', path: '/patient/payments' },
    { icon: '⚙️', label: 'Settings', path: '/patient/settings' },
  ],
  doctor: [
    { icon: '📊', label: 'Dashboard', path: '/doctor/dashboard' },
    { icon: '📅', label: 'Appointments', path: '/doctor/appointments' },
    { icon: '👥', label: 'Patients', path: '/doctor/patients' },
    { icon: '💰', label: 'Earnings', path: '/doctor/earnings' },
    { icon: '📋', label: 'Schedule', path: '/doctor/schedule' },
    { icon: '⭐', label: 'Reviews', path: '/doctor/reviews' },
    { icon: '🎥', label: 'Video Consult', path: '/doctor/video-consult' },
    { icon: '⚙️', label: 'Profile', path: '/doctor/profile' },
  ],
  hospital: [
    { icon: '📊', label: 'Dashboard', path: '/hospital/dashboard' },
    { icon: '👨‍⚕️', label: 'Doctors', path: '/hospital/doctors' },
    { icon: '🏛️', label: 'Departments', path: '/hospital/departments' },
    { icon: '📅', label: 'Appointments', path: '/hospital/appointments' },
    { icon: '🛏️', label: 'Beds', path: '/hospital/beds' },
    { icon: '🚨', label: 'Emergency', path: '/hospital/emergency' },
    { icon: '📈', label: 'Reports', path: '/hospital/reports' },
    { icon: '⚙️', label: 'Settings', path: '/hospital/settings' },
  ],
  admin: [
    { icon: '📊', label: 'Dashboard', path: '/admin/dashboard' },
    { icon: '👥', label: 'Users', path: '/admin/users' },
    { icon: '👨‍⚕️', label: 'Doctors', path: '/admin/doctors' },
    { icon: '🏥', label: 'Hospitals', path: '/admin/hospitals' },
    { icon: '📅', label: 'Appointments', path: '/admin/appointments' },
    { icon: '💳', label: 'Payments', path: '/admin/payments' },
    { icon: '🚑', label: 'Ambulances', path: '/admin/ambulances' },
    { icon: '📈', label: 'Analytics', path: '/admin/analytics' },
  ],
  ambulance: [
    { icon: '📊', label: 'Dashboard', path: '/ambulance/dashboard' },
    { icon: '📋', label: 'Bookings', path: '/ambulance/bookings' },
    { icon: '📍', label: 'Live Tracking', path: '/ambulance/tracking' },
    { icon: '📈', label: 'Earnings', path: '/ambulance/earnings' },
    { icon: '⚙️', label: 'Profile', path: '/ambulance/profile' },
  ],
};

const DashboardLayout = ({ children, role }) => {
  const dispatch = useDispatch();
  const location = useLocation();
  const sidebarOpen = useSelector(selectSidebarOpen);
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  const items = sidebarItems[role] || sidebarItems.patient;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-dark-800 border-r border-gray-200 dark:border-dark-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Sidebar header */}
          <div className="p-4 border-b border-gray-200 dark:border-dark-700">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl">🏥</span>
              <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-500">
                MediConnect
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {items.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-500/20 dark:to-primary-500/10 text-primary-700 dark:text-primary-300 font-medium'
                      : 'text-gray-600 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-700'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="ml-auto w-2 h-2 rounded-full bg-primary-500"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User info & logout */}
          <div className="p-4 border-t border-gray-200 dark:border-dark-700">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white font-bold">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {user?.name || 'User'}
                </p>
                <p className="text-xs text-gray-500 dark:text-dark-400 capitalize">
                  {role}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => dispatch(toggleSidebar())}
        />
      )}

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-dark-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-dark-700">
          <div className="flex items-center justify-between px-4 py-3">
            <button
              onClick={() => dispatch(toggleSidebar())}
              className="lg:hidden p-2 text-gray-600 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <div className="flex items-center space-x-4">
              <Link
                to="/ai-assistant"
                className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-full text-sm font-medium hover:shadow-lg transition-all"
              >
                🤖 AI Assistant
              </Link>
              <Link
                to="/emergency"
                className="px-4 py-2 bg-red-500 text-white rounded-full text-sm font-medium animate-pulse-slow"
              >
                🆘 Emergency
              </Link>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 md:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
