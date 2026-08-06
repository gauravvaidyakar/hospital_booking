import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Patient',
    image: '👩',
    content: 'MediConnect AI saved my father\'s life during a cardiac emergency. The ambulance reached in 4 minutes!',
    rating: 5,
  },
  {
    name: 'Rahul Verma',
    role: 'Patient',
    image: '👨',
    content: 'The AI symptom checker recommended the right specialist. My treatment started on time. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Dr. Meera Patel',
    role: 'Doctor',
    image: '👩‍⚕️',
    content: 'The platform makes patient management seamless. Video consultations and prescription management are excellent.',
    rating: 5,
  },
  {
    name: 'Suresh Kumar',
    role: 'Hospital Admin',
    image: '👨‍💼',
    content: 'Real-time bed availability and emergency coordination have transformed our hospital operations.',
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center px-4 py-2 bg-primary-100 dark:bg-primary-500/20 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-4">
            💬 Patient Testimonials
          </span>
          <h2 className="section-title">
            What Our <span className="gradient-text">Patients Say</span>
          </h2>
          <p className="section-subtitle">Real stories from real people whose lives we've touched</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="premium-card p-6"
            >
              <div className="flex items-center space-x-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
              <p className="text-gray-600 dark:text-dark-400 mb-4 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center space-x-3">
                <span className="text-3xl">{testimonial.image}</span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-dark-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
