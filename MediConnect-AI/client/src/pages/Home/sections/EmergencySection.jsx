import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const EmergencySection = () => {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-red-700 to-red-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center px-4 py-2 bg-white/20 text-white rounded-full text-sm font-medium mb-4">
              🆘 24/7 Emergency Services
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-display">
              Emergency? We're Here
              <br />
              <span className="text-red-200">in Minutes</span>
            </h2>
            <p className="text-lg text-red-100 mb-8 max-w-lg">
              One tap connects you to the nearest hospital, dispatches an ambulance, 
              and alerts your emergency contacts simultaneously.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/emergency"
                className="inline-flex items-center px-8 py-4 bg-white text-red-700 font-bold rounded-2xl text-lg hover:shadow-2xl transition-all hover:scale-105"
              >
                🆘 SOS Emergency
              </Link>
              <Link
                to="/ambulance"
                className="inline-flex items-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-2xl border-2 border-white/20 hover:bg-white/20 transition-all"
              >
                🚑 Book Ambulance
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: '🚑', label: 'Ambulance', time: '< 5 min' },
              { icon: '🏥', label: 'Nearest Hospital', time: 'Instant' },
              { icon: '👨‍⚕️', label: 'Emergency Doctor', time: '24/7' },
              { icon: '💊', label: 'Emergency Kit', time: 'Ready' },
            ].map((item, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <p className="text-white font-semibold">{item.label}</p>
                <p className="text-red-200 text-sm">{item.time}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EmergencySection;
