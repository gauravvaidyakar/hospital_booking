import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { emergencyAPI } from '../../services/api';

const Emergency = () => {
  const [location, setLocation] = useState({ latitude: null, longitude: null });
  const [address, setAddress] = useState('');
  const [emergencyType, setEmergencyType] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
        () => toast.error('Unable to get location. Please enter manually.')
      );
    } else {
      toast.error('Geolocation not supported');
    }
  };

  const handleSOS = async () => {
    if (!location.latitude) return toast.error('Please enable location first');
    setLoading(true);
    try {
      const { data } = await emergencyAPI.sosEmergency({
        latitude: location.latitude,
        longitude: location.longitude,
        address,
        emergencyType,
      });
      setResponse(data.data);
      toast.success('🚨 Emergency alert sent! Help is on the way.');
    } catch (error) {
      toast.error('Failed to send emergency alert');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-50 dark:from-red-950 dark:via-dark-900 dark:to-red-950 pt-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <span className="text-7xl mb-4 block animate-pulse-slow">🚨</span>
          <h1 className="text-4xl md:text-5xl font-bold text-red-700 dark:text-red-400 font-display">Emergency Services</h1>
          <p className="text-lg text-gray-600 dark:text-dark-400 mt-2">Immediate assistance at your fingertips</p>
        </motion.div>

        {!response ? (
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="premium-card p-6 space-y-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">📍 Your Location</h2>
              <button onClick={getLocation} className="btn-primary w-full">
                {location.latitude ? '📍 Location Detected' : 'Enable Location'}
              </button>
              {location.latitude && <p className="text-sm text-gray-500">Lat: {location.latitude}, Lng: {location.longitude}</p>}
              <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter your address" className="input-field" />
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="premium-card p-6 space-y-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">🆘 Emergency Type</h2>
              <select value={emergencyType} onChange={(e) => setEmergencyType(e.target.value)} className="input-field">
                <option value="">Select type</option>
                <option value="accident">Accident</option>
                <option value="cardiac">Cardiac Emergency</option>
                <option value="breathing">Breathing Difficulty</option>
                <option value="pregnancy">Pregnancy Emergency</option>
                <option value="injury">Serious Injury</option>
                <option value="burn">Burns</option>
                <option value="poisoning">Poisoning</option>
                <option value="stroke">Stroke</option>
                <option value="other">Other</option>
              </select>
              <button onClick={handleSOS} disabled={loading || !location.latitude} className="btn-emergency w-full py-6 text-xl">
                {loading ? '🚑 Dispatching...' : '🆘 SEND SOS'}
              </button>
            </motion.div>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="premium-card p-8 text-center space-y-6">
            <span className="text-6xl">🚑</span>
            <h2 className="text-2xl font-bold text-green-600 dark:text-green-400">Help is on the way!</h2>
            {response.nearestHospital && (
              <div className="p-4 bg-green-50 dark:bg-green-500/10 rounded-xl">
                <p className="font-semibold">Nearest Hospital</p>
                <p>{response.nearestHospital.name}</p>
                <p className="text-sm text-gray-500">{response.nearestHospital.phone}</p>
              </div>
            )}
            {response.nearestAmbulance && (
              <div className="p-4 bg-blue-50 dark:bg-blue-500/10 rounded-xl">
                <p className="font-semibold">Ambulance Dispatched</p>
                <p>Driver: {response.nearestAmbulance.driverName}</p>
                <p>Vehicle: {response.nearestAmbulance.vehicleNumber}</p>
                {response.nearestAmbulance.eta && <p className="text-2xl font-bold text-blue-600">ETA: {response.nearestAmbulance.eta} min</p>}
              </div>
            )}
            <p className="text-sm text-gray-500">Emergency contacts notified: {response.emergencyContactsNotified}</p>
          </motion.div>
        )}

        {/* Emergency Numbers */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { number: '108', name: 'Emergency' },
            { number: '102', name: 'Ambulance' },
            { number: '101', name: 'Fire' },
            { number: '100', name: 'Police' },
          ].map((item, i) => (
            <div key={i} className="premium-card p-4 text-center">
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">{item.number}</p>
              <p className="text-sm text-gray-600 dark:text-dark-400">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Emergency;
