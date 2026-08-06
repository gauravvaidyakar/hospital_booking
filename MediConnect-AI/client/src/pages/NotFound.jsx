import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-900">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center px-4"
      >
        <span className="text-8xl block mb-4">🔍</span>
        <h1 className="text-6xl font-bold text-gray-900 dark:text-white font-display mb-2">404</h1>
        <p className="text-xl text-gray-600 dark:text-dark-400 mb-8">
          Oops! Page not found
        </p>
        <Link to="/" className="btn-primary inline-flex">
          ← Back to Home
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
