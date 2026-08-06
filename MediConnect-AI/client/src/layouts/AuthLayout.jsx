import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex bg-white dark:bg-dark-900">
      {/* Left side - Auth forms */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center space-x-2">
              <span className="text-3xl">🏥</span>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-500 font-display">
                MediConnect AI
              </span>
            </Link>
          </div>
          <Outlet />
        </motion.div>
      </div>

      {/* Right side - Branding */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-700 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10"></div>
        <div className="relative z-10 text-center text-white px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-7xl mb-6 block">🏥</span>
            <h2 className="text-4xl font-bold mb-4 font-display">
              Welcome to MediConnect AI
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Your complete healthcare platform with AI-powered assistance
            </p>
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <span className="text-2xl block mb-1">👨‍⚕️</span>
                <p className="text-sm">Expert Doctors</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <span className="text-2xl block mb-1">🏨</span>
                <p className="text-sm">Premium Hospitals</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <span className="text-2xl block mb-1">🚑</span>
                <p className="text-sm">Emergency Services</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <span className="text-2xl block mb-1">🤖</span>
                <p className="text-sm">AI Health Assistant</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
