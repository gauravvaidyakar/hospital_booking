import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: '🤖',
    title: 'AI Health Assistant',
    description: 'Get instant health insights with our AI-powered symptom analysis and specialist recommendations.',
    color: 'from-primary-500 to-accent-500',
    link: '/ai-assistant',
  },
  {
    icon: '📅',
    title: 'Smart Appointment Booking',
    description: 'Book appointments with top doctors instantly. Get reminders and manage your schedule easily.',
    color: 'from-green-500 to-emerald-500',
    link: '/appointments',
  },
  {
    icon: '🚑',
    title: 'Emergency Services',
    description: 'One-tap SOS alerts, nearest ambulance dispatch, and real-time emergency tracking.',
    color: 'from-red-500 to-pink-500',
    link: '/emergency',
  },
  {
    icon: '🎥',
    title: 'Video Consultation',
    description: 'Consult with doctors from home via secure HD video calls. Get prescriptions online.',
    color: 'from-purple-500 to-violet-500',
    link: '/video-consult',
  },
  {
    icon: '📊',
    title: 'Health Monitor',
    description: 'Track vitals, BMI, sleep, activity, and more. AI-powered health analytics and insights.',
    color: 'from-blue-500 to-cyan-500',
    link: '/health-monitor',
  },
  {
    icon: '📍',
    title: 'Live Tracking',
    description: 'Track your doctor or ambulance in real-time on Google Maps. Know exact ETA.',
    color: 'from-orange-500 to-yellow-500',
    link: '/ambulance',
  },
  {
    icon: '💊',
    title: 'Medicine Reminder',
    description: 'Never miss your medications. Smart reminders based on your prescription schedule.',
    color: 'from-teal-500 to-green-500',
    link: '/health-monitor',
  },
  {
    icon: '🏥',
    title: 'Hospital Management',
    description: 'Complete hospital dashboard with bed availability, departments, and emergency services.',
    color: 'from-indigo-500 to-purple-500',
    link: '/hospitals',
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-primary-50/30 to-white dark:from-dark-900 dark:via-primary-500/5 dark:to-dark-900"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center px-4 py-2 bg-primary-100 dark:bg-primary-500/20 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-4">
            ✨ What We Offer
          </span>
          <h2 className="section-title">
            Comprehensive Healthcare{' '}
            <span className="gradient-text">Solutions</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Everything you need for better healthcare access, all in one platform powered by cutting-edge AI technology.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Link to={feature.link} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="premium-card p-6 premium-card-hover h-full"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-dark-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
