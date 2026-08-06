# 🏥 MediConnect AI

A modern, production-ready Full Stack Hospital Appointment & Healthcare Platform built with React, Node.js, MongoDB, and AI-powered features.

## ✨ Features

### 👥 Multi-Role System
- **Patient** - Book appointments, health tracking, medical history
- **Doctor** - Manage appointments, video consultation, home visits
- **Hospital** - Manage departments, beds, emergency services
- **Ambulance Driver** - Live tracking, emergency response
- **Admin** - Full platform management & analytics

### 🎯 Core Features
- 🔐 JWT Authentication with OTP & Google Login
- 🏥 Hospital & Doctor Search with advanced filters
- 📅 Appointment Booking with payment (Razorpay)
- 🚑 Ambulance Booking with Live Tracking
- 🆘 Emergency Mode with SOS
- 🤖 AI Health Assistant (Gemini API)
- 📊 Health Monitor with charts & analytics
- 🎥 Video Consultation
- 📍 Live Location Tracking (Google Maps)
- ⭐ Reviews & Ratings
- 🌙 Dark/Light Mode
- 📱 Fully Responsive Design

## 🛠️ Tech Stack

### Frontend
- React 18 + Vite
- Tailwind CSS + Framer Motion + GSAP
- Redux Toolkit
- Socket.io Client
- Google Maps API
- WebRTC

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT + bcrypt
- Socket.io
- Razorpay API
- Gemini AI API
- Nodemailer

## 📁 Project Structure

```
MediConnect-AI/
├── client/          # React Frontend
├── server/          # Express Backend
├── .env.example     # Environment variables template
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Razorpay account
- Google Cloud account (Maps API)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/MediConnect-AI.git
cd MediConnect-AI
```

2. **Install dependencies**
```bash
# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your API keys
```

4. **Run the application**
```bash
# Run backend (from server directory)
npm run dev

# Run frontend (from client directory)
npm run dev
```

5. **Open your browser**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## 📝 Environment Variables

See `.env.example` for all required environment variables.

## 📚 API Documentation

The API is organized into the following endpoints:

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/google` - Google OAuth
- `GET /api/doctors` - Search doctors
- `GET /api/hospitals` - Search hospitals
- `POST /api/appointments/book` - Book appointment
- `POST /api/payments/create-order` - Create payment
- `POST /api/ai/analyze-symptoms` - AI symptom analysis
- `GET /api/ambulance/nearby` - Find nearby ambulances

## 🔒 Security

- JWT token-based authentication
- Password hashing with bcrypt
- Input validation & sanitization
- Rate limiting
- Helmet security headers
- CORS protection
- XSS & CSRF protection

## 🤝 Contributing

Please read CONTRIBUTING.md for details on our code of conduct and the process for submitting pull requests.

## 📄 License

This project is licensed under the MIT License.

## ⚠️ Medical Disclaimer

This platform provides health information for educational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for medical concerns.

---

**Built with ❤️ for better healthcare access**

