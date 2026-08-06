import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const topDoctors = [
  {
    name: 'Dr. Sarah Johnson',
    speciality: 'Cardiologist',
    hospital: 'City Heart Institute',
    rating: 4.9,
    reviews: 128,
    experience: '15 years',
    image: '👨‍⚕️',
    available: true,
  },
  {
    name: 'Dr. Rajesh Kumar',
    speciality: 'Neurologist',
    hospital: 'Neuroscience Center',
    rating: 4.8,
    reviews: 96,
    experience: '12 years',
    image: '👨‍⚕️',
    available: false,
  },
  {
    name: 'Dr. Priya Sharma',
    speciality: 'Pediatrician',
    hospital: 'Children\'s Hospital',
    rating: 4.9,
    reviews: 156,
    experience: '10 years',
    image: '👩‍⚕️',
    available: true,
  },
  {
    name: 'Dr. Amit Patel',
    speciality: 'Orthopedic',
    hospital: 'Bone & Joint Clinic',
    rating: 4.7,
    reviews: 84,
    experience: '18 years',
    image: '👨‍⚕️',
    available: true,
  },
];

const TopDoctorsSection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-between items-end mb-12"
        >
          <div>
            <span className="inline-flex items-center px-4 py-2 bg-primary-100 dark:bg-primary-500/20 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-4">
              👨‍⚕️ Top Rated Doctors
            </span>
            <h2 className="section-title">
              Our Expert <span className="gradient-text">Medical Team</span>
            </h2>
            <p className="section-subtitle">Consult with the best healthcare professionals</p>
          </div>
          <Link to="/doctors" className="btn-outline hidden sm:inline-flex">
            View All Doctors →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topDoctors.map((doctor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="premium-card p-6 premium-card-hover"
            >
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-accent-400 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4">
                  {doctor.image}
                </div>
                {doctor.available && (
                  <span className="absolute top-0 right-0 status-online"></span>
                )}
              </div>
              
              <div className="text-center">
                <h3 className="font-bold text-gray-900 dark:text-white">{doctor.name}</h3>
                <p className="text-sm text-primary-600 dark:text-primary-400 font-medium">{doctor.speciality}</p>
                <p className="text-xs text-gray-500 dark:text-dark-400 mt-1">{doctor.hospital}</p>
                
                <div className="flex items-center justify-center space-x-1 mt-3">
                  <span>⭐</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{doctor.rating}</span>
                  <span className="text-gray-500">({doctor.reviews} reviews)</span>
                </div>
                
                <p className="text-xs text-gray-500 dark:text-dark-400 mt-2">{doctor.experience} experience</p>
                
                <Link
                  to={`/doctors/${index + 1}`}
                  className="mt-4 w-full inline-block px-4 py-2 bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-xl text-sm font-medium hover:bg-primary-100 dark:hover:bg-primary-500/20 transition-all"
                >
                  Book Appointment
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link to="/doctors" className="btn-outline">
            View All Doctors →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TopDoctorsSection;
