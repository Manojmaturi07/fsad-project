import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import Services from './pages/Services';
import Login from './pages/Login';
import './App.css';
import AdminPage from './pages/AdminPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AboutUs from './pages/AboutUs';
import DoctorsPage from './pages/DoctorsPage';
import FAQ from './pages/FAQ';
import Blogs from './pages/Blogs';
import Patients from './pages/Patients';
import Emergency from './pages/Emergency';
import ContactUs from './pages/ContactUs';
import PaymentPage from './pages/PaymentPage';

// Protected Route component
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
    
  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};

// Admin Protected Route component
const AdminProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  
  if (!user || user.type !== 'admin') {
    return <Navigate to="/admin-login" />;
  }

  return children;
};

function AppContent() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/services" element={
          <ProtectedRoute>
            <Services />
          </ProtectedRoute>
        } />
        <Route path="/patients" element={<Patients />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={
          <AdminProtectedRoute>
            <AdminDashboard />
          </AdminProtectedRoute>
        } />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/payment" element={<PaymentPage />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
