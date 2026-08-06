import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const healthMetrics = [
  { id: 'heart_rate', icon: '❤️', label: 'Heart Rate', value: '72', unit: 'bpm', status: 'normal', color: '#ef4444' },
  { id: 'blood_pressure', icon: '🩸', label: 'Blood Pressure', value: '120/80', unit: 'mmHg', status: 'normal', color: '#f59e0b' },
  { id: 'oxygen', icon: '🫁', label: 'Oxygen Level', value: '98', unit: '%', status: 'normal', color: '#3b82f6' },
  { id: 'blood_sugar', icon: '🍬', label: 'Blood Sugar', value: '95', unit: 'mg/dL', status: 'normal', color: '#8b5cf6' },
  { id: 'weight', icon: '⚖️', label: 'Weight', value: '72', unit: 'kg', status: 'normal', color: '#10b981' },
  { id: 'sleep', icon: '😴', label: 'Sleep', value: '7.5', unit: 'hours', status: 'normal', color: '#6366f1' },
];

const weeklyData = [
  { day: 'Mon', heartRate: 72, bloodPressure: 120, oxygen: 98, sleep: 7 },
  { day: 'Tue', heartRate: 75, bloodPressure: 118, oxygen: 97, sleep: 6.5 },
  { day: 'Wed', heartRate: 71, bloodPressure: 122, oxygen: 98, sleep: 8 },
  { day: 'Thu', heartRate: 73, bloodPressure: 119, oxygen: 99, sleep: 7.5 },
  { day: 'Fri', heartRate: 76, bloodPressure: 121, oxygen: 97, sleep: 7 },
  { day: 'Sat', heartRate: 70, bloodPressure: 117, oxygen: 98, sleep: 8.5 },
  { day: 'Sun', heartRate: 68, bloodPressure: 116, oxygen: 99, sleep: 8 },
];

const HealthMonitor = () => {
  const [selectedMetric, setSelectedMetric] = useState('heartRate');

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <span className="text-6xl mb-4 block">📊</span>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white font-display">Health Monitor</h1>
          <p className="text-lg text-gray-600 dark:text-dark-400 mt-2">Track your vital health metrics over time</p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {healthMetrics.map((metric, index) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="premium-card p-4 text-center hover:shadow-xl transition-all cursor-pointer"
              onClick={() => setSelectedMetric(metric.id)}
            >
              <div className="text-3xl mb-2">{metric.icon}</div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{metric.value}</p>
              <p className="text-xs text-gray-500 dark:text-dark-400">{metric.label}</p>
              <p className="text-xs text-gray-400">{metric.unit}</p>
              <span className="inline-block mt-2 px-2 py-0.5 bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 rounded-full text-xs">
                ✓ Normal
              </span>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="premium-card p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">💓 Heart Rate Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="heartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Area type="monotone" dataKey="heartRate" stroke="#ef4444" fill="url(#heartGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="premium-card p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">🩸 Blood Pressure & Oxygen</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Line type="monotone" dataKey="bloodPressure" stroke="#f59e0b" strokeWidth={2} name="BP" />
                <Line type="monotone" dataKey="oxygen" stroke="#3b82f6" strokeWidth={2} name="O₂" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="premium-card p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">😴 Sleep Pattern</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[0, 10]} />
                <Tooltip />
                <Bar dataKey="sleep" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* BMI Calculator */}
          <div className="premium-card p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">⚖️ BMI Calculator</h3>
            <div className="space-y-4">
              <div>
                <label className="input-label">Weight (kg)</label>
                <input type="number" defaultValue="72" className="input-field" />
              </div>
              <div>
                <label className="input-label">Height (cm)</label>
                <input type="number" defaultValue="175" className="input-field" />
              </div>
              <div className="p-4 bg-primary-50 dark:bg-primary-500/10 rounded-xl text-center">
                <p className="text-3xl font-bold text-primary-600">23.5</p>
                <p className="text-sm text-primary-600">Normal BMI (18.5 - 24.9)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <button className="btn-primary">📝 Add Health Record</button>
          <button className="btn-secondary">📄 View Reports</button>
          <button className="btn-outline">📊 Download Analytics</button>
        </div>

        <p className="text-center text-xs text-gray-500 dark:text-dark-500 mt-8">
          ⚠️ Health data shown is for demo/educational purposes. Always consult your doctor for medical advice.
        </p>
      </div>
    </div>
  );
};

export default HealthMonitor;
