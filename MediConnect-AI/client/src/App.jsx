import React, { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Helmet } from 'react-helmet-async';
import { fetchCurrentUser } from './redux/slices/authSlice';
import { setTheme, selectTheme } from './redux/slices/uiSlice';

// Layouts
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Lazy loaded pages
const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Auth/Login'));
const Register = lazy(() => import('./pages/Auth/Register'));
const ForgotPassword = lazy(() => import('./pages/Auth/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/Auth/ResetPassword'));
const PatientDashboard = lazy(() => import('./pages/Patient/Dashboard'));
const DoctorDashboard = lazy(() => import('./pages/Doctor/Dashboard'));
const HospitalDashboard = lazy(() => import('./pages/Hospital/Dashboard'));
const Hospitals = lazy(() => import('./pages/Hospitals'));
const AdminDashboard = lazy(() => import('./pages/Admin/Dashboard'));
const AmbulanceDashboard = lazy(() => import('./pages/Ambulance/Dashboard'));
const Emergency = lazy(() => import('./pages/Emergency'));
const AIAssistant = lazy(() => import('./pages/AIAssistant'));
const HealthMonitor = lazy(() => import('./pages/HealthMonitor'));
const Doctors = lazy(() => import('./pages/Doctors/DoctorsList'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-900">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-600 dark:text-dark-400">Loading...</p>
    </div>
  </div>
);

// Protected Route component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user, loading } = useSelector((state) => state.auth);

  if (loading) return <PageLoader />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    // Redirect to appropriate dashboard based on role
    const dashboardMap = {
      patient: '/patient/dashboard',
      doctor: '/doctor/dashboard',
      hospital: '/hospital/dashboard',
      ambulance: '/ambulance/dashboard',
      admin: '/admin/dashboard',
    };
    return <Navigate to={dashboardMap[user?.role] || '/'} replace />;
  }

  return children;
};

function App() {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);
  const token = useSelector((state) => state.auth.token);

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    dispatch(setTheme(savedTheme));
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, [dispatch]);

  // Fetch current user if token exists
  useEffect(() => {
    if (token) {
      dispatch(fetchCurrentUser());
    }
  }, [token, dispatch]);

  return (
    <>
      <Helmet>
        <title>MediConnect AI - Your Health, Our Priority</title>
        <meta name="description" content="Modern healthcare platform with AI-powered assistance" />
      </Helmet>

      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public Routes */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
            <Route path="/health-monitor" element={<HealthMonitor />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/hospitals" element={<Hospitals />} />
          </Route>

          {/* Auth Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
          </Route>

          {/* Patient Routes */}
          <Route
            path="/patient/*"
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <DashboardLayout role="patient">
                  <Routes>
                    <Route path="dashboard" element={<PatientDashboard />} />
                  </Routes>
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* Doctor Routes */}
          <Route
            path="/doctor/*"
            element={
              <ProtectedRoute allowedRoles={['doctor']}>
                <DashboardLayout role="doctor">
                  <Routes>
                    <Route path="dashboard" element={<DoctorDashboard />} />
                  </Routes>
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* Hospital Routes */}
          <Route
            path="/hospital/*"
            element={
              <ProtectedRoute allowedRoles={['hospital']}>
                <DashboardLayout role="hospital">
                  <Routes>
                    <Route path="dashboard" element={<HospitalDashboard />} />
                  </Routes>
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <DashboardLayout role="admin">
                  <Routes>
                    <Route path="dashboard" element={<AdminDashboard />} />
                  </Routes>
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* Ambulance Routes */}
          <Route
            path="/ambulance/*"
            element={
              <ProtectedRoute allowedRoles={['ambulance']}>
                <DashboardLayout role="ambulance">
                  <Routes>
                    <Route path="dashboard" element={<AmbulanceDashboard />} />
                  </Routes>
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
