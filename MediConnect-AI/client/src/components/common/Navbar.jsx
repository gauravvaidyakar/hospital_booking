import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { toggleTheme, selectTheme } from '../../redux/slices/uiSlice';
import { logout, selectIsAuthenticated, selectUser } from '../../redux/slices/authSlice';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useSelector(selectTheme);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);
  const unreadCount = useSelector((state) => state.notifications.unreadCount);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const dashboardLink = user ? `/${user.role}/dashboard` : '/login';
  const active = (path) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 dark:bg-dark-900/90 backdrop-blur-xl shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center space-x-2">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-3xl">🏥</motion.span>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-500 font-display">MediConnect AI</span>
          </Link>
          <div className="hidden lg:flex items-center space-x-1">
            <NavLink to="/" label="Home" isActive={active('/')} />
            <NavLink to="/doctors" label="Doctors" isActive={active('/doctors')} />
            <NavLink to="/hospitals" label="Hospitals" isActive={active('/hospitals')} />
            <NavLink to="/ambulance" label="Ambulance" isActive={active('/ambulance')} />
            <NavLink to="/ai-assistant" label="AI Assistant" isActive={active('/ai-assistant')} />
            <NavLink to="/health-monitor" label="Health Monitor" isActive={active('/health-monitor')} />
          </div>
          <div className="flex items-center space-x-3">
            <Link to="/emergency" className="hidden sm:inline-flex items-center px-4 py-2 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold rounded-full text-sm hover:from-red-700 hover:to-red-600 animate-pulse-slow transition-all shadow-lg shadow-red-500/25">🆘 Emergency</Link>
            <button onClick={() => dispatch(toggleTheme())} className="p-2 text-gray-600 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl transition-all" aria-label="Toggle theme">{theme === 'dark' ? '☀️' : '🌙'}</button>
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <Link to="/notifications" className="relative p-2 text-gray-600 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl">🔔
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">{unreadCount > 9 ? '9+' : unreadCount}</span>
                  )}
                </Link>
                <Link to={dashboardLink} className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl hover:shadow-lg transition-all"><span>👤</span><span className="text-sm font-medium hidden sm:inline">Dashboard</span></Link>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="px-4 py-2 text-gray-700 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl transition-all text-sm font-medium">Login</Link>
                <Link to="/register" className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl hover:shadow-lg transition-all text-sm font-medium">Sign Up</Link>
              </div>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-gray-600 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl">{mobileMenuOpen ? '✕' : '☰'}</button>
          </div>
</div>
      </div>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="lg:hidden bg-white dark:bg-dark-900 border-t border-gray-200 dark:border-dark-700 shadow-xl">
            <div className="px-4 py-4 space-y-2">
              <MobileNavLink to="/" label="Home" onClick={() => setMobileMenuOpen(false)} />
              <MobileNavLink to="/doctors" label="Doctors" onClick={() => setMobileMenuOpen(false)} />
              <MobileNavLink to="/hospitals" label="Hospitals" onClick={() => setMobileMenuOpen(false)} />
              <MobileNavLink to="/ambulance" label="Ambulance" onClick={() => setMobileMenuOpen(false)} />
              <MobileNavLink to="/ai-assistant" label="AI Assistant" onClick={() => setMobileMenuOpen(false)} />
              <MobileNavLink to="/health-monitor" label="Health Monitor" onClick={() => setMobileMenuOpen(false)} />
              <MobileNavLink to="/emergency" label="🚑 Emergency" onClick={() => setMobileMenuOpen(false)} />
              {isAuthenticated && (
                <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl">🚪 Logout</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const NavLink = ({ to, label, isActive }) => (
  <Link to={to} className={`px-4 py-2 text-sm font-medium rounded-xl transition-all ${isActive ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-500/10' : 'text-gray-700 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-100 dark:hover:bg-dark-800'}`}>{label}</Link>
);

const MobileNavLink = ({ to, label, onClick }) => (
  <Link to={to} onClick={onClick} className="block px-4 py-3 text-gray-700 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl transition-all">{label}</Link>
);

export default Navbar;
