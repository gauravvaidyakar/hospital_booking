import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: 'How do I book an appointment?',
    a: 'Simply search for a doctor or hospital by name, specialization, or city. Select your preferred time slot, make payment, and receive instant confirmation.',
  },
  {
    q: 'Is the AI health assistant reliable?',
    a: 'Our AI assistant uses Google Gemini API for symptom analysis and specialist recommendations. However, it provides educational information only and is not a substitute for professional medical advice.',
  },
  {
    q: 'How does the emergency service work?',
    a: 'Tap the SOS button, and we automatically detect your location, find the nearest hospital with emergency services, dispatch the closest ambulance, and notify your emergency contacts.',
  },
  {
    q: 'Can I consult a doctor from home?',
    a: 'Yes! We offer video consultations with verified doctors. You can also request a home visit from select doctors for an additional fee.',
  },
  {
    q: 'How do I track the ambulance?',
    a: 'Once booked, you can track the ambulance\'s live location on Google Maps, view the driver\'s details, and get real-time ETA updates.',
  },
  {
    q: 'Is my health data secure?',
    a: 'Absolutely. We use industry-standard encryption, JWT authentication, and follow HIPAA guidelines to ensure your medical data remains private and secure.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'We accept all major payment methods including credit/debit cards, UPI, net banking, and digital wallets through our secure Razorpay integration.',
  },
  {
    q: 'Can I cancel or reschedule appointments?',
    a: 'Yes, you can cancel or reschedule appointments up to 4 hours before the scheduled time. Refunds are processed as per our cancellation policy.',
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-20 lg:py-28 bg-gray-50 dark:bg-dark-800/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center px-4 py-2 bg-primary-100 dark:bg-primary-500/20 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-4">
            ❓ FAQs
          </span>
          <h2 className="section-title">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="premium-card overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-medium text-gray-900 dark:text-white pr-4">
                  {faq.q}
                </span>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-xl flex-shrink-0"
                >
                  {openIndex === index ? '−' : '+'}
                </motion.span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="px-5 pb-5 text-gray-600 dark:text-dark-400 leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
