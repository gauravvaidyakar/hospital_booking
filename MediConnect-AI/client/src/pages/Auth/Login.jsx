import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { login, googleLogin, clearError } from '../../redux/slices/authSlice';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({ email: '', password: '' });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
    return () => dispatch(clearError());
  }, [isAuthenticated, navigate, dispatch]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(login(formData));
  };

  const handleGoogleLogin = () => {
    // Placeholder for Google OAuth
    toast.success('Google login will be implemented with OAuth');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome Back</h2>
      <p className="text-gray-600 dark:text-dark-400 mb-8">Sign in to your account</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="input-label">Email</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="input-field"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="input-label">Password</label>
          <input
            type="password"
            required
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="input-field"
            placeholder="••••••••"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2 text-sm text-gray-600 dark:text-dark-400">
            <input type="checkbox" className="rounded" />
            <span>Remember me</span>
          </label>
          <Link to="/forgot-password" className="text-sm text-primary-600 dark:text-primary-400 hover:underline">
            Forgot password?
          </Link>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-lg disabled:opacity-50">
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <div className="mt-6">
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200 dark:border-dark-600"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white dark:bg-dark-900 px-4 text-gray-500">Or continue with</span>
          </div>
        </div>

        <button onClick={handleGoogleLogin} className="w-full py-3 border-2 border-gray-200 dark:border-dark-600 rounded-xl flex items-center justify-center space-x-2 hover:bg-gray-50 dark:hover:bg-dark-800 transition-all">
          <span>🔵</span>
          <span className="font-medium text-gray-700 dark:text-dark-300">Google</span>
        </button>
      </div>

      <p className="mt-6 text-center text-sm text-gray-600 dark:text-dark-400">
        Don't have an account?{' '}
        <Link to="/register" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">
          Sign up
        </Link>
      </p>
    </motion.div>
  );
};

export default Login;
