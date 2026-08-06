const { GoogleGenerativeAI } = require('@google/generative-ai');

/**
 * AI Service using Google Gemini API
 * Provides symptom analysis, health recommendations, and chatbot responses
 */

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'placeholder_key');

// Medical disclaimer that must be included with all AI responses
const MEDICAL_DISCLAIMER = `
⚠️ **Medical Disclaimer**
This information is for educational purposes only and is not a medical diagnosis. 
Please consult a qualified healthcare provider for proper medical advice, diagnosis, or treatment.
Never disregard professional medical advice or delay in seeking it based on this information.
`;

/**
 * Get the Gemini model
 */
const getModel = (modelName = 'gemini-pro') => {
  return genAI.getGenerativeModel({ model: modelName });
};

/**
 * Analyze symptoms and provide recommendations
 * @param {string} symptoms - Patient's symptoms description
 * @param {Object} patientInfo - Optional patient information
 */
const analyzeSymptoms = async (symptoms, patientInfo = {}) => {
  try {
    const model = getModel();

    const prompt = `
      You are a medical AI assistant for MediConnect AI healthcare platform.
      Analyze the following symptoms and provide:
      1. Possible conditions that match (general, not specific)
      2. Recommended specialist to consult
      3. General precautions and lifestyle suggestions
      4. When to seek emergency care

      IMPORTANT RULES:
      - NEVER prescribe specific medications as confirmed treatment
      - NEVER provide definitive diagnosis
      - Always recommend consulting a qualified doctor
      - Include the medical disclaimer

      Patient Symptoms: ${symptoms}
      ${patientInfo.age ? `Age: ${patientInfo.age}` : ''}
      ${patientInfo.gender ? `Gender: ${patientInfo.gender}` : ''}
      ${patientInfo.existingConditions ? `Existing Conditions: ${patientInfo.existingConditions}` : ''}

      Format the response in a clear, structured way with sections.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return {
      success: true,
      analysis: text,
      disclaimer: MEDICAL_DISCLAIMER,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error('❌ AI symptom analysis failed:', error.message);
    
    // Fallback static analysis for common symptoms
    return getFallbackAnalysis(symptoms);
  }
};

/**
 * AI Chatbot response
 */
const chatWithAI = async (message, conversationHistory = []) => {
  try {
    const model = getModel();

    const contextPrompt = `
      You are MediBot, a friendly and knowledgeable health assistant for MediConnect AI.
      You help users understand health topics, suggest when to see a doctor,
      and provide general wellness tips.

      RULES:
      - Be empathetic and supportive
      - Never diagnose or prescribe medication
      - Always include medical disclaimer for health-related questions
      - For emergencies, tell users to call emergency services immediately
      - Recommend booking appointments with relevant specialists when appropriate

      Previous conversation context provided below.
    `;

    const historyText = conversationHistory
      .map((msg) => `${msg.role}: ${msg.content}`)
      .join('\n');

    const fullPrompt = `${contextPrompt}\n\n${historyText}\n\nUser: ${message}\n\nMediBot:`;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();

    return {
      success: true,
      response: text,
      disclaimer: MEDICAL_DISCLAIMER,
    };
  } catch (error) {
    console.error('❌ AI chat failed:', error.message);
    return {
      success: false,
      response: 'I apologize, but I am unable to process your request right now. Please try again later or consult a healthcare professional for immediate concerns.',
      error: error.message,
    };
  }
};

/**
 * Recommend specialist based on symptoms
 */
const recommendSpecialist = async (symptoms) => {
  try {
    const model = getModel();

    const prompt = `
      Based on the following symptoms, recommend the most appropriate medical specialist to consult.
      ONLY respond with the specialist name and a brief reason (1 sentence).

      Symptoms: ${symptoms}

      Example format:
      "Recommended Specialist: Cardiologist
       Reason: Chest pain and shortness of breath are commonly associated with heart conditions."
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return {
      success: true,
      recommendation: text,
      disclaimer: MEDICAL_DISCLAIMER,
    };
  } catch (error) {
    console.error('❌ Specialist recommendation failed:', error.message);
    // Fallback to keyword-based matching
    return getSpecialistFallback(symptoms);
  }
};

/**
 * Fallback analysis when Gemini API fails
 */
const getFallbackAnalysis = (symptoms) => {
  const symptomLower = symptoms.toLowerCase();
  let analysis = '';

  if (symptomLower.includes('chest') || symptomLower.includes('heart')) {
    analysis = `Based on your symptoms, here are general possibilities:

**Possible Areas of Concern:**
- Cardiovascular system

**Recommended Specialist:**
- Cardiologist

**General Suggestions:**
- Rest and avoid strenuous activities
- Monitor your symptoms
- Keep a record of when symptoms occur

**When to Seek Emergency Care:**
- Severe chest pain or pressure
- Difficulty breathing
- Pain spreading to arm or jaw`;
  } else if (symptomLower.includes('head') || symptomLower.includes('migraine')) {
    analysis = `Based on your symptoms, here are general possibilities:

**Possible Areas of Concern:**
- Neurological system

**Recommended Specialist:**
- Neurologist (for chronic/recurring)
- General Physician (for occasional)

**General Suggestions:**
- Rest in a dark, quiet room
- Stay hydrated
- Maintain regular sleep schedule

**When to Seek Emergency Care:**
- Sudden severe headache
- Headache with fever or stiff neck
- Headache after head injury`;
  } else if (symptomLower.includes('fever') || symptomLower.includes('cold') || symptomLower.includes('flu')) {
    analysis = `Based on your symptoms, here are general possibilities:

**Possible Areas of Concern:**
- Respiratory system / General infection

**Recommended Specialist:**
- General Physician

**General Suggestions:**
- Get plenty of rest
- Stay hydrated
- Monitor temperature
- Use over-the-counter medications as directed

**When to Seek Emergency Care:**
- High fever (>103°F / 39.4°C)
- Difficulty breathing
- Confusion or disorientation`;
  } else {
    analysis = `Thank you for sharing your symptoms. Based on the information provided:

**Recommended Next Steps:**
1. Consult a General Physician for initial evaluation
2. Keep a symptom diary (when they occur, severity, duration)
3. Note any triggers or patterns

**When to Seek Emergency Care:**
- Sudden severe symptoms
- Difficulty breathing
- Chest pain
- Loss of consciousness
- Severe bleeding`;
  }

  return {
    success: true,
    analysis,
    disclaimer: MEDICAL_DISCLAIMER,
    timestamp: new Date().toISOString(),
    source: 'fallback',
  };
};

/**
 * Fallback specialist recommendation
 */
const getSpecialistFallback = (symptoms) => {
  const symptomLower = symptoms.toLowerCase();
  const specialistMap = [
    { keywords: ['chest pain', 'heart', 'palpitations'], specialist: 'Cardiologist' },
    { keywords: ['skin', 'rash', 'acne', 'eczema'], specialist: 'Dermatologist' },
    { keywords: ['headache', 'migraine', 'dizziness', 'seizure'], specialist: 'Neurologist' },
    { keywords: ['eye', 'vision', 'blur'], specialist: 'Ophthalmologist' },
    { keywords: ['bone', 'joint', 'back pain', 'fracture'], specialist: 'Orthopedic' },
    { keywords: ['stomach', 'abdomen', 'digestion', 'nausea'], specialist: 'Gastroenterologist' },
    { keywords: ['pregnancy', 'menstrual', 'fertility'], specialist: 'Gynecologist' },
    { keywords: ['child', 'infant', 'pediatric'], specialist: 'Pediatrician' },
    { keywords: ['depression', 'anxiety', 'stress', 'mental'], specialist: 'Psychiatrist' },
    { keywords: ['breathing', 'asthma', 'lung', 'cough'], specialist: 'Pulmonologist' },
    { keywords: ['diabetes', 'thyroid', 'hormone'], specialist: 'Endocrinologist' },
    { keywords: ['kidney', 'urinary', 'bladder'], specialist: 'Nephrologist' },
    { keywords: ['cancer', 'tumor', 'oncology'], specialist: 'Oncologist' },
    { keywords: ['ear', 'hearing', 'throat', 'sinus'], specialist: 'ENT Specialist' },
    { keywords: ['teeth', 'gum', 'dental', 'mouth'], specialist: 'Dentist' },
  ];

  for (const mapping of specialistMap) {
    if (mapping.keywords.some((keyword) => symptomLower.includes(keyword))) {
      return {
        success: true,
        recommendation: `**Recommended Specialist:** ${mapping.specialist}\n**Reason:** Your symptoms are commonly associated with conditions treated by a ${mapping.specialist}.`,
        disclaimer: MEDICAL_DISCLAIMER,
        source: 'fallback',
      };
    }
  }

  return {
    success: true,
    recommendation: `**Recommended Specialist:** General Physician\n**Reason:** For initial evaluation and proper referral based on your symptoms.`,
    disclaimer: MEDICAL_DISCLAIMER,
    source: 'fallback',
  };
};

module.exports = {
  analyzeSymptoms,
  chatWithAI,
  recommendSpecialist,
};

