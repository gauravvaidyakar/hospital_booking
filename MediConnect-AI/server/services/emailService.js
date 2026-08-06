const nodemailer = require('nodemailer');

/**
 * Email service using Nodemailer
 * Supports appointment reminders, verification, and notifications
 */

// Create reusable transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

/**
 * Send an email
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.text - Plain text content
 * @param {string} options.html - HTML content
 */
const sendEmail = async (options) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"MediConnect AI" <${process.env.EMAIL_FROM || 'noreply@mediconnect.com'}>`,
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Email sending failed:', error.message);
    // Don't throw - email failures shouldn't break main flow
    return { success: false, error: error.message };
  }
};

/**
 * Send OTP email
 */
const sendOTPEmail = async (email, otp, type = 'verification') => {
  const subject =
    type === 'password_reset'
      ? 'Password Reset OTP - MediConnect AI'
      : 'Email Verification OTP - MediConnect AI';

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f4f7fc; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 20px auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
        .header { background: linear-gradient(135deg, #2563eb, #1d4ed8); padding: 30px; text-align: center; }
        .header h1 { color: white; margin: 0; font-size: 24px; }
        .content { padding: 30px; }
        .otp-box { background: #f0f7ff; border: 2px dashed #2563eb; border-radius: 12px; padding: 20px; text-align: center; margin: 20px 0; }
        .otp-code { font-size: 36px; font-weight: bold; color: #2563eb; letter-spacing: 8px; margin: 10px 0; }
        .footer { padding: 20px 30px; background: #f8fafc; text-align: center; font-size: 12px; color: #64748b; }
        .disclaimer { font-size: 11px; color: #94a3b8; margin-top: 15px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🏥 MediConnect AI</h1>
        </div>
        <div class="content">
          <h2>${type === 'password_reset' ? 'Password Reset Request' : 'Verify Your Email'}</h2>
          <p>Hello,</p>
          <p>Use the following OTP to ${type === 'password_reset' ? 'reset your password' : 'verify your email address'}:</p>
          <div class="otp-box">
            <div class="otp-code">${otp}</div>
            <p style="color: #64748b; margin: 5px 0;">Valid for 10 minutes</p>
          </div>
          <p>If you didn't request this, please ignore this email.</p>
        </div>
        <div class="footer">
          <p>🏥 MediConnect AI - Your Health, Our Priority</p>
          <p class="disclaimer">This is an automated message. Please do not reply.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to: email,
    subject,
    html,
    text: `Your OTP for ${type} is: ${otp}. Valid for 10 minutes.`,
  });
};

/**
 * Send appointment confirmation email
 */
const sendAppointmentConfirmation = async (email, appointmentDetails) => {
  const { patientName, doctorName, hospitalName, date, timeSlot, type } =
    appointmentDetails;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Segoe UI', sans-serif; background: #f4f7fc; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 20px auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
        .header { background: linear-gradient(135deg, #059669, #047857); padding: 30px; text-align: center; }
        .header h1 { color: white; margin: 0; font-size: 24px; }
        .content { padding: 30px; }
        .details { background: #f8fafc; border-radius: 12px; padding: 20px; margin: 20px 0; }
        .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e2e8f0; }
        .detail-row:last-child { border-bottom: none; }
        .label { color: #64748b; font-weight: 600; }
        .value { color: #1e293b; }
        .footer { padding: 20px; text-align: center; font-size: 12px; color: #64748b; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✅ Appointment Confirmed</h1>
        </div>
        <div class="content">
          <h2>Hello ${patientName},</h2>
          <p>Your appointment has been confirmed. Here are the details:</p>
          <div class="details">
            <div class="detail-row">
              <span class="label">Doctor</span>
              <span class="value">${doctorName}</span>
            </div>
            <div class="detail-row">
              <span class="label">Hospital</span>
              <span class="value">${hospitalName}</span>
            </div>
            <div class="detail-row">
              <span class="label">Date</span>
              <span class="value">${date}</span>
            </div>
            <div class="detail-row">
              <span class="label">Time</span>
              <span class="value">${timeSlot}</span>
            </div>
            <div class="detail-row">
              <span class="label">Type</span>
              <span class="value">${type}</span>
            </div>
          </div>
          <p style="text-align: center; margin-top: 20px;">
            <a href="${process.env.CLIENT_URL}/appointments" 
               style="background: #2563eb; color: white; padding: 12px 30px; border-radius: 8px; text-decoration: none; display: inline-block;">
              View Appointment
            </a>
          </p>
        </div>
        <div class="footer">
          <p>🏥 MediConnect AI - Your Health, Our Priority</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to: email,
    subject: 'Appointment Confirmed - MediConnect AI',
    html,
    text: `Your appointment with ${doctorName} at ${hospitalName} on ${date} at ${timeSlot} is confirmed.`,
  });
};

/**
 * Send emergency alert email
 */
const sendEmergencyAlert = async (email, alertDetails) => {
  const { patientName, location, emergencyType } = alertDetails;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Segoe UI', sans-serif; background: #fef2f2; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 20px auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #dc2626, #b91c1c); padding: 30px; text-align: center; }
        .header h1 { color: white; margin: 0; font-size: 24px; }
        .content { padding: 30px; }
        .alert-box { background: #fef2f2; border: 2px solid #ef4444; border-radius: 12px; padding: 20px; margin: 20px 0; }
        .footer { padding: 20px; text-align: center; font-size: 12px; color: #64748b; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚨 Emergency Alert</h1>
        </div>
        <div class="content">
          <div class="alert-box">
            <h2 style="color: #dc2626; margin: 0;">Emergency Reported</h2>
            <p><strong>Patient:</strong> ${patientName}</p>
            <p><strong>Type:</strong> ${emergencyType}</p>
            <p><strong>Location:</strong> ${location}</p>
          </div>
        </div>
        <div class="footer">
          <p>🏥 MediConnect AI - Emergency Response System</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to: email,
    subject: '🚨 Emergency Alert - MediConnect AI',
    html,
    text: `Emergency alert for ${patientName}. Type: ${emergencyType}. Location: ${location}.`,
  });
};

module.exports = {
  sendEmail,
  sendOTPEmail,
  sendAppointmentConfirmation,
  sendEmergencyAlert,
};

