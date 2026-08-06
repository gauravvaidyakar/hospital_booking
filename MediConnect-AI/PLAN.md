# MediConnect AI - Complete Architecture Plan

## Project Overview
A production-ready Full Stack Hospital Appointment & Healthcare Platform with 100+ features across 5 user roles.

## Tech Stack
- **Frontend**: React 18 + Vite + Tailwind CSS + Framer Motion + GSAP
- **Backend**: Node.js + Express.js (MVC Architecture)
- **Database**: MongoDB Atlas (Mongoose ODM)
- **Auth**: JWT + bcrypt + Google OAuth
- **State**: Redux Toolkit
- **Real-time**: Socket.io
- **Maps**: Google Maps API (placeholder)
- **Payments**: Razorpay
- **AI**: Google Gemini API
- **Email**: Nodemailer
- **Image Upload**: Cloudinary (placeholder)
- **SMS**: Placeholder implementation

## Folder Structure

```
MediConnect-AI/
├── client/                          # React + Vite Frontend (Port 5173)
│   ├── public/                      # Static assets
│   ├── src/
│   │   ├── assets/                  # Images, icons, animations
│   │   ├── components/
│   │   │   ├── common/              # Navbar, Footer, Loaders, ThemeToggle
│   │   │   ├── ui/                  # Cards, Buttons, Inputs, Badges, Modals
│   │   │   ├── maps/                # MapView, LiveTracker, NearbyPlaces
│   │   │   ├── charts/             # Health charts (Recharts)
│   │   │   └── ai/                  # AI Chatbot component
│   │   ├── layouts/
│   │   │   ├── MainLayout.jsx
│   │   │   ├── DashboardLayout.jsx
│   │   │   ├── PatientLayout.jsx
│   │   │   ├── DoctorLayout.jsx
│   │   │   ├── HospitalLayout.jsx
│   │   │   ├── AmbulanceLayout.jsx
│   │   │   └── AdminLayout.jsx
│   │   ├── pages/
│   │   │   ├── Home/
│   │   │   ├── Auth/
│   │   │   ├── Patient/
│   │   │   ├── Doctor/
│   │   │   ├── Hospital/
│   │   │   ├── Ambulance/
│   │   │   ├── Admin/
│   │   │   ├── Emergency/
│   │   │   ├── HealthMonitor/
│   │   │   └── AIAssistant/
│   │   ├── redux/
│   │   │   ├── store.js
│   │   │   └── slices/             # authSlice, patientSlice, doctorSlice, etc.
│   │   ├── services/
│   │   │   └── api.js              # Axios instance with interceptors
│   │   ├── utils/
│   │   │   ├── constants.js
│   │   │   ├── helpers.js
│   │   │   └── validators.js
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useSocket.js
│   │   │   └── useGeolocation.js
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
├── server/                          # Express Backend (Port 5000)
│   ├── config/
│   │   ├── db.js                   # MongoDB Atlas connection
│   │   ├── env.js                  # Environment config
│   │   └── cors.js                 # CORS configuration
│   ├── models/
│   │   ├── User.js
│   │   ├── Doctor.js
│   │   ├── Hospital.js
│   │   ├── Appointment.js
│   │   ├── Review.js
│   │   ├── Payment.js
│   │   ├── Ambulance.js
│   │   ├── AmbulanceBooking.js
│   │   ├── Notification.js
│   │   ├── MedicalRecord.js
│   │   ├── HealthRecord.js
│   │   ├── EmergencyContact.js
│   │   └── OTP.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── doctorController.js
│   │   ├── hospitalController.js
│   │   ├── appointmentController.js
│   │   ├── reviewController.js
│   │   ├── paymentController.js
│   │   ├── ambulanceController.js
│   │   ├── emergencyController.js
│   │   ├── aiController.js
│   │   ├── healthController.js
│   │   ├── notificationController.js
│   │   └── adminController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── doctorRoutes.js
│   │   ├── hospitalRoutes.js
│   │   ├── appointmentRoutes.js
│   │   ├── reviewRoutes.js
│   │   ├── paymentRoutes.js
│   │   ├── ambulanceRoutes.js
│   │   ├── emergencyRoutes.js
│   │   ├── aiRoutes.js
│   │   ├── healthRoutes.js
│   │   ├── notificationRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── roleAuth.js
│   │   ├── validate.js
│   │   ├── errorHandler.js
│   │   ├── rateLimiter.js
│   │   └── upload.js
│   ├── validators/
│   │   ├── authValidator.js
│   │   ├── appointmentValidator.js
│   │   └── doctorValidator.js
│   ├── services/
│   │   ├── emailService.js
│   │   ├── smsService.js
│   │   ├── paymentService.js
│   │   ├── aiService.js
│   │   ├── mapService.js
│   │   └── cloudinaryService.js
│   ├── socket/
│   │   └── index.js
│   ├── utils/
│   │   ├── AppError.js
│   │   ├── catchAsync.js
│   │   ├── helpers.js
│   │   └── constants.js
│   ├── server.js
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

## Database Schema Design

### Users Collection
- name, email, phone, password, role (patient|doctor|hospital|ambulance|admin)
- profileImage, address, city, isVerified, isActive
- googleId, otp, otpExpiry, resetPasswordToken

### Doctors Collection
- userId (ref User), hospitalId (ref Hospital)
- specialization, qualifications[], experience, consultationFee
- languages[], availability[], ratings, reviewsCount
- isAvailable, isVerified, certificates[]

### Hospitals Collection
- userId (ref User), name, description, images[]
- address, city, coordinates (lat/lng)
- departments[], openingHours, emergencyAvailable
- bedsAvailable, icuBeds, operationTheatres
- bloodBankAvailable, ratings, reviewsCount

### Appointments Collection
- patientId, doctorId, hospitalId
- date, timeSlot, status (pending|confirmed|cancelled|completed)
- type (clinic|video|home), paymentStatus
- symptoms, notes, prescription

### Reviews Collection
- userId, doctorId/hospitalId, targetType
- rating, comment, images[]

### Payments Collection
- appointmentId, userId, amount, currency
- paymentMethod, razorpayOrderId/StripeId
- status (pending|completed|failed|refunded)

### Ambulance Collection
- driverId, hospitalId, vehicleNumber, vehicleType
- isAvailable, currentLocation (lat/lng)
- driverName, driverPhone, driverPhoto

### AmbulanceBookings Collection
- patientId, ambulanceId, hospitalId
- pickupLocation, dropLocation, status
- emergencyType, estimatedArrival

### Notifications Collection
- userId, type, title, message
- isRead, createdAt

### MedicalRecords Collection
- patientId, doctorId, hospitalId
- recordType (prescription|report|image), fileUrl
- description, date

### HealthRecords Collection
- patientId, recordType (heartRate|bloodPressure|etc.)
- value, unit, date, notes

## API Endpoints

### Auth (/api/auth)
- POST /register, /login, /google
- POST /forgot-password, /reset-password
- POST /verify-otp, /send-otp

### Users (/api/users)
- GET /profile, PUT /profile
- PUT /change-password

### Doctors (/api/doctors)
- GET / (search/filter), GET /:id
- GET /nearby, GET /available
- PUT /availability (doctor only)

### Hospitals (/api/hospitals)
- GET / (search/filter), GET /:id
- GET /nearby

### Appointments (/api/appointments)
- POST /book, GET / (my appointments)
- PUT /:id/cancel, PUT /:id/reschedule

### Reviews (/api/reviews)
- POST /, GET /:targetType/:targetId

### Payments (/api/payments)
- POST /create-order, POST /verify

### Ambulance (/api/ambulance)
- GET /nearby, POST /book
- PUT /:id/status

### Emergency (/api/emergency)
- POST /sos, GET /nearby-services

### AI (/api/ai)
- POST /analyze-symptoms, POST /chat

### Health (/api/health)
- POST /records, GET /records
- GET /analytics

### Admin (/api/admin)
- GET /users, GET /doctors, GET /hospitals
- GET /appointments, GET /analytics

## Implementation Phases

### Phase 1: Project Setup & Foundation
- Initialize client (Vite + React + Tailwind)
- Initialize server (Express + MongoDB)
- Configure environment variables
- Set up folder structure

### Phase 2: Backend Core
- Database models
- Authentication (JWT + bcrypt + OTP)
- Middleware (auth, roles, error handling)

### Phase 3: Backend API
- All CRUD controllers & routes
- Services (email, payment, AI, maps)
- Socket.io setup
- Validation

### Phase 4: Frontend Foundation
- Redux store setup
- API service layer
- Common components (Navbar, Footer, Theme)
- Auth pages (Login, Register, Forgot Password)

### Phase 5: Frontend Pages
- Home page (Hero, Search, Featured)
- Patient Dashboard
- Doctor Dashboard  
- Hospital Dashboard
- Admin Dashboard
- Ambulance Module
- Emergency Mode
- Health Monitor
- AI Assistant

### Phase 6: Premium Features
- Live tracking with Google Maps
- Video consultation UI
- Health charts & analytics
- Notifications system
- PWA setup
- Responsive design polish
- Animations & transitions

