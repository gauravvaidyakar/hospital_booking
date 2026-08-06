/**
 * SMS Service - Placeholder Implementation
 * 
 * This is a placeholder service for SMS functionality.
 * To integrate with a real SMS provider (Twilio, MSG91, etc.):
 * 1. Install the provider's SDK
 * 2. Configure API keys in environment variables
 * 3. Replace the placeholder implementation
 */

/**
 * Send SMS message
 * @param {string} to - Recipient phone number
 * @param {string} message - SMS message content
 * @param {string} type - Type of SMS (otp, alert, reminder)
 */
const sendSMS = async (to, message, type = 'general') => {
  try {
    // Placeholder: Log SMS to console
    console.log('📱 [SMS Placeholder]');
    console.log(`   To: ${to}`);
    console.log(`   Type: ${type}`);
    console.log(`   Message: ${message}`);
    console.log('   Status: SIMULATED (no SMS provider configured)');
    
    // In production, integrate with SMS provider:
    // 
    // For Twilio:
    // const twilio = require('twilio');
    // const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
    // await client.messages.create({
    //   body: message,
    //   from: process.env.TWILIO_PHONE,
    //   to: to
    // });
    //
    // For MSG91:
    // const msg91 = require('msg91')();
    // msg91.send(to, message, process.env.MSG91_SENDER_ID);

    return {
      success: true,
      messageId: `PLACEHOLDER_${Date.now()}`,
      provider: 'placeholder',
    };
  } catch (error) {
    console.error('❌ SMS sending failed:', error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Send OTP via SMS
 */
const sendOTPSMS = async (phone, otp) => {
  const message = `Your MediConnect AI verification code is: ${otp}. Valid for 10 minutes. Do not share this code. - MEDICT`;
  return sendSMS(phone, message, 'otp');
};

/**
 * Send appointment reminder SMS
 */
const sendAppointmentReminderSMS = async (phone, details) => {
  const { doctorName, date, time } = details;
  const message = `Reminder: You have an appointment with Dr. ${doctorName} on ${date} at ${time}. - MediConnect AI`;
  return sendSMS(phone, message, 'reminder');
};

/**
 * Send emergency alert SMS
 */
const sendEmergencyAlertSMS = async (phone, alertDetails) => {
  const { patientName, emergencyType } = alertDetails;
  const message = `🚨 EMERGENCY: ${patientName} needs help. Type: ${emergencyType}. - MediConnect AI Emergency Response`;
  return sendSMS(phone, message, 'alert');
};

module.exports = {
  sendSMS,
  sendOTPSMS,
  sendAppointmentReminderSMS,
  sendEmergencyAlertSMS,
};

