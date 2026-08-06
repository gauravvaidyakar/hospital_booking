import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { authAPI } from '../../services/api';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authAPI.forgotPassword({ email });
      setSent(true);
      toast.success('Password reset link sent to your email');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send reset link');
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Forgot Password?</h2>
      <p className="text-gray-600 dark:text-dark-400 mb-8">
        {sent ? 'Check your email for the reset link' : 'Enter your email to receive a reset link'}
      </p>

      {!sent ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="input-label">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="you@example.com" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-lg disabled:opacity-50">
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>
      ) : (
        <div className="text-center p-8 bg-green-50 dark:bg-green-500/10 rounded-2xl">
          <p className="text-4xl mb-4">✉️</p>
          <p className="text-green-700 dark:text-green-300 font-medium">Reset link sent to {email}</p>
          <p className="text-sm text-green-600 dark:text-green-400 mt-2">Please check your inbox and spam folder</p>
        </div>
      )}

      <p className="mt-6 text-center text-sm text-gray-600 dark:text-dark-400">
        Remember your password?{' '}
        <Link to="/login" className="text-primary-600 font-medium hover:underline">Sign in</Link>
      </p>
    </motion.div>
  );
};

export default ForgotPassword;
