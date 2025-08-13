import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const location = useLocation();
  const activePage = location.pathname.split('/')[1] || 'home';
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isDoctorLoggedIn, setIsDoctorLoggedIn] = useState(false);

  const handleLoginClick = () => {
    navigate('/login');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="logo">
        <Link to="/" className="logo-link">
          <div className="logo-container">
            <div className="logo-text">
              Medi<span className="logo-highlight">Care</span>
            </div>
          </div>
        </Link>
      </div>
      <nav className="nav-menu">
        <ul>
          <li className={activePage === 'home' ? 'active' : ''}>
            <Link to="/">Home</Link>
          </li>
          <li className={activePage === 'about' ? 'active' : ''}>
            <Link to="/about">About Us</Link>
          </li>
          <li className={activePage === 'doctors' ? 'active' : ''}>
            <Link to="/doctors">Doctors</Link>
          </li>
          <li className={activePage === 'blogs' ? 'active' : ''}>
            <Link to="/blogs">Blog</Link>
          </li>
          <li className={activePage === 'patients' ? 'active' : ''}>
            <Link to="/patients">Patients</Link>
          </li>
          <li className={activePage === 'faq' ? 'active' : ''}>
            <Link to="/faq">FAQs</Link>
          </li>
          {user && user.role === 'doctor' && (
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
          )}
        </ul>
      </nav>
      <div className="header-buttons">
        {user ? (
          <>
            <span className="welcome-text">Welcome, {user.name}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </>
        ) : (
          <button 
            className="login-btn" 
            onClick={handleLoginClick}
          >
            Login
          </button>
        )}
        <Link to="/emergency" className="contact-btn">
          Emergency
        </Link>
      </div>
    </header>
  );
}

export default Navbar; 