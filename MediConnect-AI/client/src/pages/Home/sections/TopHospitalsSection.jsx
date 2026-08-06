import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const topHospitals = [
  {
    name: 'City Medical Center',
    location: 'Mumbai, India',
    rating: 4.8,
    reviews: 2456,
    beds: 500,
    departments: 25,
    emergency: true,
    image: '🏥',
  },
  {
    name: 'National Healthcare Institute',
    location: 'Delhi, India',
    rating: 4.7,
    reviews: 1834,
    beds: 750,
    departments: 30,
    emergency: true,
    image: '🏨',
  },
  {
    name: 'Apollo Super Speciality',
    location: 'Bangalore, India',
    rating: 4.9,
    reviews: 3245,
    beds: 1000,
    departments: 40,
    emergency: true,
    image: '🏥',
  },
  {
    name: 'MediCity Hospital',
    location: 'Hyderabad, India',
    rating: 4.6,
    reviews: 1543,
    beds: 400,
    departments: 20,
    emergency: true,
    image: '🏥',
  },
];

const TopHospitalsSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gray-50 dark:bg-dark-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-between items-end mb-12"
        >
          <div>
            <span className="inline-flex items-center px-4 py-2 bg-primary-100 dark:bg-primary-500/20 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-4">
              🏥 Premier Hospitals
            </span>
            <h2 className="section-title">
              Top Rated <span className="gradient-text">Hospitals</span>
            </h2>
            <p className="section-subtitle">World-class healthcare facilities near you</p>
          </div>
          <Link to="/hospitals" className="btn-outline hidden sm:inline-flex">
            View All Hospitals →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topHospitals.map((hospital, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="premium-card p-6 premium-card-hover"
            >
              <div className="text-5xl mb-4">{hospital.image}</div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                {hospital.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-dark-400 mb-3">
                📍 {hospital.location}
              </p>
              <div className="flex items-center space-x-1 mb-3">
                <span>⭐</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {hospital.rating}
                </span>
                <span className="text-sm text-gray-500">
                  ({hospital.reviews.toLocaleString()} reviews)
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="badge-primary">{hospital.beds} Beds</span>
                <span className="badge-primary">{hospital.departments} Dept</span>
                {hospital.emergency && <span className="badge-danger">🚑 Emergency</span>}
              </div>
              <Link
                to={`/hospitals`}
                className="text-primary-600 dark:text-primary-400 text-sm font-medium hover:underline"
              >
                View Details →
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile view all */}
        <div className="mt-8 text-center sm:hidden">
          <Link to="/hospitals" className="btn-outline">
            View All Hospitals →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TopHospitalsSection;
