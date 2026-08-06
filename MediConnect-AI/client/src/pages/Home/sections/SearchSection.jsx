import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const SearchSection = () => {
  const navigate = useNavigate();
  const [searchType, setSearchType] = useState('doctor');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedSpeciality, setSelectedSpeciality] = useState('');

  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad'];
  const specialities = [
    'Cardiologist', 'Dermatologist', 'Neurologist', 'Pediatrician',
    'Orthopedic', 'Gynecologist', 'Ophthalmologist', 'General Physician',
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.append('search', searchQuery);
    if (selectedCity) params.append('city', selectedCity);
    if (selectedSpeciality) params.append('specialization', selectedSpeciality);

    const basePath = searchType === 'doctor' ? '/doctors' : '/hospitals';
    navigate(`${basePath}?${params.toString()}`);
  };

  return (
    <section className="relative -mt-20 z-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="premium-card p-6 md:p-8 shadow-2xl"
        >
          {/* Tabs */}
          <div className="flex space-x-1 bg-gray-100 dark:bg-dark-700 rounded-2xl p-1 mb-6">
            {[
              { id: 'doctor', label: '👨‍⚕️ Find Doctor' },
              { id: 'hospital', label: '🏥 Find Hospital' },
              { id: 'disease', label: '🩺 By Disease' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSearchType(tab.id)}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                  searchType === tab.id
                    ? 'bg-white dark:bg-dark-800 text-primary-600 dark:text-primary-400 shadow-sm'
                    : 'text-gray-600 dark:text-dark-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <span>🔍</span>
                </div>
                <input
                  type="text"
                  placeholder={searchType === 'doctor' ? 'Search doctors...' : searchType === 'hospital' ? 'Search hospitals...' : 'Search by disease...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pl-12"
                />
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <span>📍</span>
                </div>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="input-field pl-12 appearance-none"
                >
                  <option value="">All Cities</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <span>🩺</span>
                </div>
                <select
                  value={selectedSpeciality}
                  onChange={(e) => setSelectedSpeciality(e.target.value)}
                  className="input-field pl-12 appearance-none"
                >
                  <option value="">All Specialities</option>
                  {specialities.map((spec) => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full py-4 text-lg">
              Search {searchType === 'doctor' ? 'Doctors' : searchType === 'hospital' ? 'Hospitals' : 'by Disease'}
            </button>
          </form>

          {/* Quick filters */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-sm text-gray-500 dark:text-dark-400 mr-2">Popular:</span>
            {['Cardiologist', 'Dentist', 'Child Specialist', 'Skin Doctor'].map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setSearchType('doctor');
                  setSelectedSpeciality(tag);
                }}
                className="px-3 py-1 bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-dark-300 rounded-full text-xs hover:bg-primary-100 dark:hover:bg-primary-500/20 hover:text-primary-700 dark:hover:text-primary-300 transition-all"
              >
                {tag}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SearchSection;
