import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';
import Navbar from '../components/Navbar';
import axios from 'axios';

const Login = () => {
    
  const navigate = useNavigate();
  const { login } = useAuth();
  const [activeTab, setActiveTab] = useState('patient-login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    specialization: '',
    licenseNumber: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
      if (activeTab === 'patient-login' || activeTab === 'doctor-login') {
    const loginPayload = {
      email: formData.email,
      password: formData.password,
    };

    if (activeTab === 'doctor-login') {
      loginPayload.licenseNumber = formData.licenseNumber;
    }

    const loginEndpoint =
      activeTab === 'patient-login'
        ? 'http://localhost:8080/api/patients/login'
        : 'http://localhost:8080/api/doctors/login';

    try {
      const response = await axios.post(loginEndpoint, loginPayload);
      if (response.status === 200) {
        alert('Login successful');

        const userData = response.data;

        login({
          email: userData.email,
          name: userData.fullName || userData.name,
          type: activeTab.includes('doctor') ? 'doctor' : 'patient',
        });

        if (activeTab.includes('doctor')) {
          navigate('/admin');
        } else {
          navigate('/services');
        }
        return; // Don't execute the fake login logic below
      }
    } catch (error) {
      alert('Login failed: Invalid credentials');
      console.error(error);
      return;
    }
  }

     if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  const endpoint =
    activeTab === 'patient-signup'
      ? 'http://localhost:8080/api/patients/signup'
      : activeTab === 'doctor-signup'
      ? 'http://localhost:8080/api/doctors/signup'
      : null;

  if (!endpoint) return;

  const payload =
    activeTab === 'patient-signup'
      ? {
          fullName: formData.name,
          email: formData.email,
          password: formData.password
        }
      : {
          fullName: formData.name,
          email: formData.email,
          specialization: formData.specialization,
          licenseNumber: formData.licenseNumber,
          password: formData.password
        };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      alert('Signup successful');
      navigate('/');
    } else {
      alert('Signup failed');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Error occurred during signup');
  }
    // Here you would typically make an API call to your backend
    // For now, we'll simulate a successful login/signup
    const userData = {
      email: formData.email,
      name: formData.name,
      type: activeTab === 'admin-login' ? 'admin' : 
            activeTab.includes('doctor') ? 'doctor' : 'patient'
    };
    
    login(userData);
    
    // Redirect based on user type and action (login/signup)
    if (userData.type === 'admin') {
      navigate('/admin-dashboard');
    } else if (userData.type === 'doctor') {
      if (activeTab === 'doctor-signup') {
        // Redirect to home page after doctor signup
        navigate('/');
      } else {
        // Redirect to admin page after doctor login
        navigate('/admin');
      }
    } else {
      navigate('/services');
    }
  };

  return (
    <div className="login-page">
      <Navbar />
      <div className="login-container">
        <div className="login-box">
          <div className="login-tabs">
            <button
              className={`tab-btn ${activeTab === 'patient-login' ? 'active' : ''}`}
              onClick={() => setActiveTab('patient-login')}
            >
              Patient Login
            </button>
            <button
              className={`tab-btn ${activeTab === 'patient-signup' ? 'active' : ''}`}
              onClick={() => setActiveTab('patient-signup')}
            >
              Patient Sign Up
            </button>
            <button
              className={`tab-btn ${activeTab === 'doctor-login' ? 'active' : ''}`}
              onClick={() => setActiveTab('doctor-login')}
            >
              Doctor Login
            </button>
            <button
              className={`tab-btn ${activeTab === 'doctor-signup' ? 'active' : ''}`}
              onClick={() => setActiveTab('doctor-signup')}
            >
              Doctor Sign Up
            </button>
            <button
              className={`tab-btn ${activeTab === 'admin-login' ? 'active' : ''}`}
              onClick={() => setActiveTab('admin-login')}
            >
              Admin Login
            </button>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {activeTab === 'admin-login' ? (
              <>
                <div className="form-group">
                  <label htmlFor="email">Admin Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter admin email"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter password"
                  />
                </div>
              </>
            ) : activeTab === 'doctor-login' ? (
              <>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter email"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter password"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="licenseNumber">License Number</label>
                  <input
                    type="text"
                    id="licenseNumber"
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    required
                    placeholder="Enter license number"
                  />
                </div>
              </>
            ) : activeTab === 'doctor-signup' ? (
              <>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter email"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="specialization">Specialization</label>
                  <input
                    type="text"
                    id="specialization"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    required
                    placeholder="Enter specialization"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="licenseNumber">Medical License Number</label>
                  <input
                    type="text"
                    id="licenseNumber"
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    required
                    placeholder="Enter license number"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter password"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="Confirm password"
                  />
                </div>
              </>
            ) : activeTab === 'patient-signup' ? (
              <>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter email"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter password"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="Confirm password"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter email"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter password"
                  />
                </div>
              </>
            )}

            <button type="submit" className="login-btn">
              {activeTab.includes('signup') ? 'Sign Up' : 'Login'}
            </button>

            {!activeTab.includes('admin') && (
              <p className="form-footer">
                {activeTab.includes('signup') ? 'Already have an account? ' : "Don't have an account? "}
                <span 
                  onClick={() => setActiveTab(activeTab.includes('signup') ? 
                    activeTab.replace('signup', 'login') : 
                    activeTab.replace('login', 'signup'))} 
                  className="switch-link"
                >
                  {activeTab.includes('signup') ? 'Login' : 'Sign Up'}
                </span>
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};


export default Login; 