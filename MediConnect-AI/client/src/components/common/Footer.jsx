import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-dark-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-3xl">🏥</span>
              <span className="text-xl font-bold text-white font-display">
                MediConnect AI
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Revolutionizing healthcare access with AI-powered technology. 
              Your health journey, simplified.
            </p>
            <div className="flex space-x-4">
              <SocialLink icon="📘" href="#" />
              <SocialLink icon="🐦" href="#" />
              <SocialLink icon="📸" href="#" />
              <SocialLink icon="💼" href="#" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <FooterLink to="/doctors" label="Find Doctors" />
              <FooterLink to="/hospitals" label="Find Hospitals" />
              <FooterLink to="/ambulance" label="Book Ambulance" />
              <FooterLink to="/ai-assistant" label="AI Health Assistant" />
              <FooterLink to="/health-monitor" label="Health Monitor" />
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              <FooterLink to="/appointments" label="Book Appointment" />
              <FooterLink to="/video-consult" label="Video Consultation" />
              <FooterLink to="/home-visit" label="Doctor Home Visit" />
              <FooterLink to="/emergency" label="Emergency Services" />
              <FooterLink to="/lab-tests" label="Lab Tests" />
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <span>📍</span>
                <span>123 Healthcare Ave, Medical District, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📞</span>
                <span>+91 1800-123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>✉️</span>
                <span>support@mediconnect.ai</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>🕐</span>
                <span>24/7 Emergency Support</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} MediConnect AI. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-500">
              <Link to="/privacy" className="hover:text-gray-300 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-gray-300 transition-colors">
                Terms of Service
              </Link>
              <Link to="/disclaimer" className="hover:text-gray-300 transition-colors">
                Medical Disclaimer
              </Link>
            </div>
          </div>
          <p className="mt-4 text-xs text-gray-600 text-center">
            ⚠️ Medical Disclaimer: This platform provides health information for educational purposes only. 
            It is not a substitute for professional medical advice. Always consult a qualified healthcare provider.
          </p>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ to, label }) => (
  <li>
    <Link
      to={to}
      className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
    >
      {label}
    </Link>
  </li>
);

const SocialLink = ({ icon, href }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-xl flex items-center justify-center text-lg transition-all hover:scale-110"
  >
    {icon}
  </a>
);

export default Footer;
