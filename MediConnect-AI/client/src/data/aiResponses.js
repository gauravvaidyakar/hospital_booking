export const symptomAnalysis = {
  "chest pain": {
    possibleConditions: [
      { name: "Angina", probability: "High", description: "Reduced blood flow to the heart muscle" },
      { name: "Acid Reflux / GERD", probability: "Medium", description: "Stomach acid flowing back into the esophagus" },
      { name: "Costochondritis", probability: "Medium", description: "Inflammation of the cartilage connecting ribs to breastbone" },
      { name: "Panic Attack", probability: "Low", description: "Sudden episode of intense fear triggering physical reactions" },
    ],
    specialist: "Cardiologist",
    urgency: "Immediate - Visit Emergency Room if severe",
    precautions: [
      "Seek immediate medical attention if pain is severe or accompanied by shortness of breath",
      "Rest and avoid physical exertion",
      "Keep nitrogycerin handy if prescribed by doctor",
      "Maintain a heart-healthy diet low in saturated fats",
    ],
  },
  "headache": {
    possibleConditions: [
      { name: "Tension Headache", probability: "High", description: "Most common type of headache from muscle tension" },
      { name: "Migraine", probability: "Medium", description: "Intense throbbing pain often with nausea and light sensitivity" },
      { name: "Sinus Headache", probability: "Medium", description: "Pain around sinuses due to inflammation" },
      { name: "Cluster Headache", probability: "Low", description: "Severe headaches occurring in cyclical patterns" },
    ],
    specialist: "Neurologist",
    urgency: "Routine - Consult within a week",
    precautions: [
      "Rest in a quiet, dark room",
      "Stay hydrated",
      "Apply cold or warm compress to forehead",
      "Avoid trigger foods like aged cheese, processed meats",
      "Maintain regular sleep schedule",
    ],
  },
  "fever": {
    possibleConditions: [
      { name: "Viral Infection", probability: "High", description: "Common cold, flu, or other viral illnesses" },
      { name: "Bacterial Infection", probability: "Medium", description: "Urinary tract infection, strep throat, etc." },
      { name: "Dengue Fever", probability: "Low", description: "Mosquito-borne viral infection common in tropical areas" },
      { name: "Malaria", probability: "Low", description: "Parasitic infection transmitted by mosquitoes" },
    ],
    specialist: "General Physician",
    urgency: "Moderate - Consult within 24-48 hours",
    precautions: [
      "Take rest and stay hydrated",
      "Monitor temperature regularly",
      "Use paracetamol as per recommended dosage",
      "Seek immediate care if temperature exceeds 103°F (39.4°C)",
      "Watch for warning signs: difficulty breathing, severe headache, rash",
    ],
  },
  "back pain": {
    possibleConditions: [
      { name: "Muscle Strain", probability: "High", description: "Stretching or tearing of muscles or tendons" },
      { name: "Herniated Disc", probability: "Medium", description: "Ruptured disc pressing on spinal nerves" },
      { name: "Sciatica", probability: "Medium", description: "Pain radiating along the sciatic nerve" },
      { name: "Spinal Stenosis", probability: "Low", description: "Narrowing of the spinal canal" },
    ],
    specialist: "Orthopedic Surgeon",
    urgency: "Routine - Consult within a week",
    precautions: [
      "Apply ice packs for first 48 hours, then heat therapy",
      "Maintain proper posture while sitting and standing",
      "Avoid heavy lifting and twisting motions",
      "Gentle stretching exercises",
      "Sleep on a firm mattress with proper support",
    ],
  },
  "skin rash": {
    possibleConditions: [
      { name: "Allergic Reaction", probability: "High", description: "Reaction to food, medication, or environmental triggers" },
      { name: "Eczema", probability: "Medium", description: "Chronic inflammatory skin condition" },
      { name: "Psoriasis", probability: "Low", description: "Autoimmune condition causing rapid skin cell buildup" },
      { name: "Fungal Infection", probability: "Medium", description: "Ringworm, athlete's foot, or other fungal conditions" },
    ],
    specialist: "Dermatologist",
    urgency: "Routine - Consult within a week unless severe",
    precautions: [
      "Avoid scratching the affected area",
      "Apply moisturizer regularly",
      "Avoid known allergens",
      "Use gentle, fragrance-free skin products",
      "Keep the area clean and dry",
    ],
  },
  "eye pain": {
    possibleConditions: [
      { name: "Digital Eye Strain", probability: "High", description: "Eye discomfort from prolonged screen use" },
      { name: "Conjunctivitis", probability: "Medium", description: "Inflammation of the eye's outer membrane" },
      { name: "Dry Eye Syndrome", probability: "Medium", description: "Insufficient tear production or quality" },
      { name: "Glaucoma", probability: "Low", description: "Increased pressure in the eye damaging the optic nerve" },
    ],
    specialist: "Ophthalmologist",
    urgency: "Immediate if sudden vision loss, otherwise within 24-48 hours",
    precautions: [
      "Follow the 20-20-20 rule: every 20 mins, look 20 feet away for 20 seconds",
      "Use artificial tears for dry eyes",
      "Avoid rubbing eyes",
      "Wear protective eyewear when needed",
      "Reduce screen brightness and use blue light filters",
    ],
  },
  "stomach pain": {
    possibleConditions: [
      { name: "Gastritis", probability: "High", description: "Inflammation of the stomach lining" },
      { name: "Irritable Bowel Syndrome", probability: "Medium", description: "Chronic condition affecting the large intestine" },
      { name: "Appendicitis", probability: "Low", description: "Inflammation of the appendix" },
      { name: "Food Poisoning", probability: "Medium", description: "Illness from contaminated food" },
    ],
    specialist: "Gastroenterologist",
    urgency: "Immediate if severe pain, otherwise within 24-48 hours",
    precautions: [
      "Avoid spicy and oily foods",
      "Eat small, frequent meals instead of large ones",
      "Stay hydrated with clear liquids",
      "Apply a warm compress to the abdomen",
      "Avoid aspirin and NSAIDs which can irritate the stomach",
    ],
  },
};

export const quickHealthTips = [
  {
    id: 1,
    title: "Stay Hydrated",
    tip: "Drink at least 8 glasses of water daily. Proper hydration improves energy, skin health, and organ function.",
    icon: "💧",
  },
  {
    id: 2,
    title: "Exercise Regularly",
    tip: "30 minutes of moderate exercise 5 times a week can reduce the risk of heart disease, diabetes, and depression.",
    icon: "🏃",
  },
  {
    id: 3,
    title: "Balanced Diet",
    tip: "Include colorful fruits and vegetables in every meal. Aim for at least 5 servings of fruits and vegetables daily.",
    icon: "🥗",
  },
  {
    id: 4,
    title: "Sleep Hygiene",
    tip: "Maintain a consistent sleep schedule. Adults need 7-9 hours of quality sleep for optimal health.",
    icon: "😴",
  },
  {
    id: 5,
    title: "Stress Management",
    tip: "Practice mindfulness or meditation for 10 minutes daily. Chronic stress can lead to numerous health problems.",
    icon: "🧘",
  },
  {
    id: 6,
    title: "Regular Check-ups",
    tip: "Schedule annual health check-ups. Early detection of health issues leads to better treatment outcomes.",
    icon: "🏥",
  },
  {
    id: 7,
    title: "Limit Screen Time",
    tip: "Take regular breaks from screens. Follow the 20-20-20 rule to reduce digital eye strain.",
    icon: "📱",
  },
  {
    id: 8,
    title: "Wash Hands Frequently",
    tip: "Proper hand hygiene prevents the spread of infections. Wash hands for at least 20 seconds with soap.",
    icon: "🧼",
  },
];

export const specialistRecommendations = [
  { symptom: "Chest Pain", specialist: "Cardiologist", icon: "❤️" },
  { symptom: "Persistent Headache", specialist: "Neurologist", icon: "🧠" },
  { symptom: "Joint Pain", specialist: "Orthopedic Surgeon", icon: "🦴" },
  { symptom: "Skin Problems", specialist: "Dermatologist", icon: "🧴" },
  { symptom: "Eye Problems", specialist: "Ophthalmologist", icon: "👁️" },
  { symptom: "Mental Health", specialist: "Psychiatrist", icon: "🧘" },
  { symptom: "Digestive Issues", specialist: "Gastroenterologist", icon: "🫁" },
  { symptom: "Hormonal Issues", specialist: "Endocrinologist", icon: "⚡" },
  { symptom: "Breathing Problems", specialist: "Pulmonologist", icon: "🫁" },
  { symptom: "Kidney Problems", specialist: "Nephrologist", icon: "🫘" },
  { symptom: "Pregnancy & Women's Health", specialist: "Gynecologist", icon: "👩" },
  { symptom: "Children's Health", specialist: "Pediatrician", icon: "👶" },
  { symptom: "Urinary Issues", specialist: "Urologist", icon: "🫘" },
  { symptom: "Ear, Nose, Throat", specialist: "ENT Specialist", icon: "👂" },
];
