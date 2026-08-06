import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from './sections/HeroSection';
import SearchSection from './sections/SearchSection';
import FeaturesSection from './sections/FeaturesSection';
import TopDoctorsSection from './sections/TopDoctorsSection';
import TopHospitalsSection from './sections/TopHospitalsSection';
import EmergencySection from './sections/EmergencySection';
import TestimonialsSection from './sections/TestimonialsSection';
import FAQSection from './sections/FAQSection';
import ContactSection from './sections/ContactSection';
import StatsSection from './sections/StatsSection';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const mainRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: mainRef,
    offset: ['start start', 'end end'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  useEffect(() => {
    // GSAP animations for sections
    const sections = document.querySelectorAll('.animate-section');
    
    sections.forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div ref={mainRef} className="overflow-hidden">
      {/* Hero */}
      <HeroSection />

      {/* Search */}
      <SearchSection />

      {/* Stats Counter */}
      <StatsSection />

      {/* Features */}
      <FeaturesSection />

      {/* Top Doctors */}
      <TopDoctorsSection />

      {/* Top Hospitals */}
      <TopHospitalsSection />

      {/* Emergency */}
      <EmergencySection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* FAQ */}
      <FAQSection />

      {/* Contact */}
      <ContactSection />

      {/* CTA Banner */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-primary-700 to-accent-700">
          <div className="absolute inset-0 bg-grid opacity-10"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-6 font-display"
          >
            Ready to Transform Your Healthcare Experience?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
          >
            Join millions of users who trust MediConnect AI for their healthcare needs. 
            Book appointments, consult doctors, and manage your health all in one place.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/register"
              className="px-8 py-4 bg-white text-primary-700 font-bold rounded-2xl hover:shadow-2xl transition-all hover:scale-105 text-lg"
            >
              Get Started Free
            </Link>
            <Link
              to="/doctors"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-2xl border-2 border-white/20 hover:bg-white/20 transition-all text-lg"
            >
              Find a Doctor
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
