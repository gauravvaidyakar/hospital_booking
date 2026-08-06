import React, { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

const stats = [
  { icon: '👨‍⚕️', value: '50,000+', label: 'Expert Doctors' },
  { icon: '🏥', value: '10,000+', label: 'Hospitals' },
  { icon: '❤️', value: '1M+', label: 'Happy Patients' },
  { icon: '🚑', value: '< 5 min', label: 'Emergency Response' },
  { icon: '⭐', value: '4.9/5', label: 'Patient Rating' },
  { icon: '🤖', value: '24/7', label: 'AI Support' },
];

const StatsSection = () => {
  return (
    <section className="py-16 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-primary-700 to-accent-700">
        <div className="absolute inset-0 bg-grid opacity-10"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-white mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display">
            Making Healthcare Accessible for Everyone
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center text-white"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-bold font-display mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-primary-100">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
