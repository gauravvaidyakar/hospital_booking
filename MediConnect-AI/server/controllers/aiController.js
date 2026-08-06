const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');
const aiService = require('../services/aiService');

/**
 * @desc    Analyze symptoms
 * @route   POST /api/ai/analyze-symptoms
 * @access  Private
 */
const analyzeSymptoms = catchAsync(async (req, res, next) => {
  const { symptoms, age, gender, existingConditions } = req.body;

  if (!symptoms || symptoms.trim().length < 3) {
    return next(new AppError('Please describe your symptoms in detail', 400));
  }

  const patientInfo = { age, gender, existingConditions };
  const result = await aiService.analyzeSymptoms(symptoms, patientInfo);

  res.status(200).json({
    success: true,
    ...result,
    timestamp: new Date().toISOString(),
  });
});

/**
 * @desc    Chat with AI health assistant
 * @route   POST /api/ai/chat
 * @access  Private
 */
const chatWithAI = catchAsync(async (req, res, next) => {
  const { message, conversationHistory } = req.body;

  if (!message || message.trim().length < 1) {
    return next(new AppError('Please enter a message', 400));
  }

  const result = await aiService.chatWithAI(message, conversationHistory || []);

  res.status(200).json({
    success: true,
    ...result,
    timestamp: new Date().toISOString(),
  });
});

/**
 * @desc    Recommend specialist
 * @route   POST /api/ai/recommend-specialist
 * @access  Private
 */
const recommendSpecialist = catchAsync(async (req, res, next) => {
  const { symptoms } = req.body;

  if (!symptoms || symptoms.trim().length < 3) {
    return next(new AppError('Please describe your symptoms', 400));
  }

  const result = await aiService.recommendSpecialist(symptoms);

  res.status(200).json({
    success: true,
    ...result,
    timestamp: new Date().toISOString(),
  });
});

/**
 * @desc    Get common health tips
 * @route   GET /api/ai/health-tips
 * @access  Public
 */
const getHealthTips = catchAsync(async (req, res, next) => {
  const tips = [
    {
      title: 'Stay Hydrated',
      description: 'Drink at least 8 glasses of water daily for optimal health.',
      icon: '💧',
      category: 'general',
    },
    {
      title: 'Regular Exercise',
      description: '30 minutes of moderate exercise daily can reduce health risks by 50%.',
      icon: '🏃',
      category: 'fitness',
    },
    {
      title: 'Balanced Diet',
      description: 'Include fruits, vegetables, proteins, and whole grains in your meals.',
      icon: '🥗',
      category: 'nutrition',
    },
    {
      title: 'Adequate Sleep',
      description: '7-8 hours of quality sleep is essential for immune function.',
      icon: '😴',
      category: 'general',
    },
    {
      title: 'Stress Management',
      description: 'Practice meditation or deep breathing exercises daily.',
      icon: '🧘',
      category: 'mental',
    },
    {
      title: 'Regular Checkups',
      description: 'Annual health checkups can detect issues early.',
      icon: '🏥',
      category: 'preventive',
    },
    {
      title: 'Hand Hygiene',
      description: 'Wash hands regularly to prevent infections.',
      icon: '🧼',
      category: 'preventive',
    },
    {
      title: 'Digital Detox',
      description: 'Take regular breaks from screens to reduce eye strain.',
      icon: '📱',
      category: 'mental',
    },
  ];

  res.status(200).json({
    success: true,
    count: tips.length,
    data: tips,
  });
});

/**
 * @desc    Get medicine reminder tips
 * @route   POST /api/ai/medicine-tips
 * @access  Private
 */
const getMedicineTips = catchAsync(async (req, res, next) => {
  const { medications } = req.body;

  if (!medications || !Array.isArray(medications)) {
    return next(new AppError('Please provide medication list', 400));
  }

  // General medicine adherence tips (not specific advice)
  const tips = medications.map((med) => ({
    name: med.name || 'Medication',
    tip: `Take as prescribed by your doctor. Set a daily reminder. Never adjust dosage without consulting your doctor.`,
    reminder: med.dosage ? `Prescribed dosage: ${med.dosage}` : 'Follow prescription',
  }));

  res.status(200).json({
    success: true,
    data: tips,
    disclaimer: 'This information is for reference only. Always follow your doctor\'s prescription.',
  });
});

module.exports = {
  analyzeSymptoms,
  chatWithAI,
  recommendSpecialist,
  getHealthTips,
  getMedicineTips,
};

