export const weeklyHealthData = {
  heartRate: [
    { day: "Mon", value: 72 },
    { day: "Tue", value: 75 },
    { day: "Wed", value: 68 },
    { day: "Thu", value: 74 },
    { day: "Fri", value: 71 },
    { day: "Sat", value: 69 },
    { day: "Sun", value: 73 },
  ],
  bloodPressure: {
    systolic: [
      { day: "Mon", value: 120 },
      { day: "Tue", value: 118 },
      { day: "Wed", value: 122 },
      { day: "Thu", value: 119 },
      { day: "Fri", value: 121 },
      { day: "Sat", value: 117 },
      { day: "Sun", value: 120 },
    ],
    diastolic: [
      { day: "Mon", value: 80 },
      { day: "Tue", value: 78 },
      { day: "Wed", value: 82 },
      { day: "Thu", value: 79 },
      { day: "Fri", value: 81 },
      { day: "Sat", value: 77 },
      { day: "Sun", value: 80 },
    ],
  },
  oxygenLevel: [
    { day: "Mon", value: 98 },
    { day: "Tue", value: 97 },
    { day: "Wed", value: 99 },
    { day: "Thu", value: 98 },
    { day: "Fri", value: 97 },
    { day: "Sat", value: 98 },
    { day: "Sun", value: 99 },
  ],
  bloodSugar: [
    { day: "Mon", value: 95 },
    { day: "Tue", value: 102 },
    { day: "Wed", value: 98 },
    { day: "Thu", value: 105 },
    { day: "Fri", value: 100 },
    { day: "Sat", value: 97 },
    { day: "Sun", value: 99 },
  ],
  weight: [
    { day: "Mon", value: 72.5 },
    { day: "Tue", value: 72.3 },
    { day: "Wed", value: 72.1 },
    { day: "Thu", value: 72.0 },
    { day: "Fri", value: 71.8 },
    { day: "Sat", value: 71.6 },
    { day: "Sun", value: 71.5 },
  ],
  sleep: [
    { day: "Mon", value: 7.5 },
    { day: "Tue", value: 6.8 },
    { day: "Wed", value: 8.0 },
    { day: "Thu", value: 7.2 },
    { day: "Fri", value: 6.5 },
    { day: "Sat", value: 8.5 },
    { day: "Sun", value: 7.8 },
  ],
  waterIntake: [
    { day: "Mon", value: 8 },
    { day: "Tue", value: 7 },
    { day: "Wed", value: 9 },
    { day: "Thu", value: 6 },
    { day: "Fri", value: 8 },
    { day: "Sat", value: 10 },
    { day: "Sun", value: 7 },
  ],
};

export const monthlyHealthData = {
  heartRate: Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    value: Math.floor(Math.random() * 20) + 65,
  })),
  bloodSugar: Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    value: Math.floor(Math.random() * 30) + 85,
  })),
};

export const currentHealth = {
  heartRate: { value: 72, status: "normal", unit: "bpm", min: 60, max: 100 },
  bloodPressure: { systolic: 120, diastolic: 80, status: "normal", unit: "mmHg" },
  oxygenLevel: { value: 98, status: "normal", unit: "%", min: 95, max: 100 },
  bloodSugar: { value: 98, status: "normal", unit: "mg/dL", min: 70, max: 140 },
  weight: { value: 71.5, status: "normal", unit: "kg" },
  bmi: { value: 23.4, status: "normal", unit: "kg/m²", category: "Normal Weight" },
  sleep: { value: 7.5, status: "good", unit: "hours", min: 7, max: 9 },
  waterIntake: { value: 8, status: "good", unit: "glasses", target: 8 },
};

export const healthTips = [
  {
    id: 1,
    title: "Stay Hydrated",
    description: "Drink at least 8 glasses of water daily to maintain optimal health.",
    icon: "💧",
    color: "blue",
  },
  {
    id: 2,
    title: "Exercise Regularly",
    description: "30 minutes of moderate exercise daily reduces heart disease risk by 35%.",
    icon: "🏃",
    color: "green",
  },
  {
    id: 3,
    title: "Balanced Diet",
    description: "Include fruits, vegetables, whole grains, and lean proteins in your meals.",
    icon: "🥗",
    color: "yellow",
  },
  {
    id: 4,
    title: "Sleep Well",
    description: "7-9 hours of quality sleep is essential for physical and mental health.",
    icon: "😴",
    color: "purple",
  },
  {
    id: 5,
    title: "Stress Management",
    description: "Practice meditation or deep breathing to reduce stress levels.",
    icon: "🧘",
    color: "indigo",
  },
];

export const bmiCategories = [
  { range: "Below 18.5", category: "Underweight", color: "blue" },
  { range: "18.5 - 24.9", category: "Normal Weight", color: "green" },
  { range: "25.0 - 29.9", category: "Overweight", color: "yellow" },
  { range: "30.0 - 34.9", category: "Obesity Class I", color: "orange" },
  { range: "35.0 - 39.9", category: "Obesity Class II", color: "red" },
  { range: "40.0 & Above", category: "Obesity Class III", color: "darkred" },
];
