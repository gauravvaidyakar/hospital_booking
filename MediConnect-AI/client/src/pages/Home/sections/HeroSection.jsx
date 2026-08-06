import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900">
        <div className="absolute inset-0 bg-grid opacity-30 dark:opacity-10"></div>
      </div>

      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-300/20 dark:bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-300/20 dark:bg-accent-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary-200/10 to-accent-200/10 dark:from-primary-500/5 dark:to-accent-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center px-4 py-2 bg-primary-100 dark:bg-primary-500/20 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-6">
                🚀 Trusted by 100,000+ Patients
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight font-display"
            >
              Your Health,{' '}
              <span className="gradient-text">Our Priority</span>
              <br />
              <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Powered by AI
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-dark-400 max-w-2xl leading-relaxed"
            >
              Experience the future of healthcare with AI-powered consultations, 
              real-time doctor tracking, emergency services, and comprehensive 
              health monitoring — all in one platform.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/register"
                className="group relative px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-primary-500/30 transition-all duration-300 hover:scale-105 text-center"
              >
                <span className="relative z-10">Get Started Free</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-primary-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Link>
              <Link
                to="/doctors"
                className="px-8 py-4 bg-white dark:bg-dark-800 text-gray-900 dark:text-white font-semibold rounded-2xl border-2 border-gray-200 dark:border-dark-600 hover:border-primary-500 dark:hover:border-primary-500 hover:shadow-lg transition-all text-center"
              >
                Find a Doctor
              </Link>
              <Link
                to="/emergency"
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-red-500/30 animate-pulse-slow transition-all text-center"
              >
                🆘 Emergency
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center gap-8"
            >
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🏆</span>
                <span className="text-sm text-gray-600 dark:text-dark-400">Top Rated Platform</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🔒</span>
                <span className="text-sm text-gray-600 dark:text-dark-400">HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🤖</span>
                <span className="text-sm text-gray-600 dark:text-dark-400">AI Powered</span>
              </div>
            </motion.div>
          </div>

          {/* Right - Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block relative"
          >
            <div className="relative">
              {/* Main illustration card */}
              <div className="premium-card p-8">
                <div className="space-y-6">
                  {/* Doctor card */}
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-500/10 dark:to-primary-500/5 rounded-2xl">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center text-3xl">
                      👨‍⚕️
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Dr. Sarah Johnson</p>
                      <p className="text-sm text-gray-600 dark:text-dark-400">Cardiologist</p>
                      <div className="flex items-center space-x-1 mt-1">
                        <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span>
                        <span className="text-sm text-gray-500 ml-1">4.9</span>
                      </div>
                    </div>
                    <span className="ml-auto status-online"></span>
                  </div>

                  {/* Hospital card */}
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-accent-50 to-accent-100 dark:from-accent-500/10 dark:to-accent-500/5 rounded-2xl">
                    <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-accent-600 rounded-2xl flex items-center justify-center text-3xl">
                      🏥
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">City Medical Center</p>
                      <p className="text-sm text-gray-600 dark:text-dark-400">2.5 km away</p>
                      <p className="text-xs text-green-600 dark:text-green-400">🚑 Emergency Available</p>
                    </div>
                  </div>

                  {/* Ambulance card */}
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-red-50 to-red-100 dark:from-red-500/10 dark:to-red-500/5 rounded-2xl animate-pulse-slow">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-2xl flex items-center justify-center text-3xl">
                      🚑
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Ambulance En Route</p>
                      <p className="text-sm text-gray-600 dark:text-dark-400">ETA: 4 minutes</p>
                    </div>
                    <span className="ml-auto text-2xl">📍</span>
                  </div>

                  {/* AI Assistant */}
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-500/10 dark:to-green-500/5 rounded-2xl">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center text-3xl">
                      🤖
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">AI Health Assistant</p>
                      <p className="text-sm text-gray-600 dark:text-dark-400">Ready to help 24/7</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -top-4 -right-4 bg-white dark:bg-dark-800 rounded-2xl shadow-xl p-4"
              >
                <span className="text-2xl">⭐</span>
                <p className="text-sm font-bold text-gray-900 dark:text-white">4.9/5</p>
                <p className="text-xs text-gray-500">Rating</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
