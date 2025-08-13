import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import '../styles/Doctors.css';
import axios from 'axios';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    email: '',
    specialization: '',
    licenseNumber: '',
    phone: '',
    experience: '',
    education: ''
  });
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/doctors');
      setDoctors(response.data);
    } catch (error) {
      console.error('Error fetching doctors:', error);
      // For demo purposes, using mock data
      setDoctors([
        {
          id: 1,
          name: "Dr. Sarah Johnson",
          specialization: "Cardiology",
          licenseNumber: "MD123456",
          email: "sarah.johnson@medical.com",
          phone: "+1 234-567-8901",
          experience: "15 years",
          education: "MD, Harvard Medical School"
        },
        {
          id: 2,
          name: "Dr. Michael Chen",
          specialization: "Neurology",
          licenseNumber: "MD789012",
          email: "michael.chen@medical.com",
          phone: "+1 234-567-8902",
          experience: "12 years",
          education: "MD, Stanford Medical School"
        },
        {
          id: 3,
          name: "Dr. Emily Brown",
          specialization: "Pediatrics",
          licenseNumber: "MD345678",
          email: "emily.brown@medical.com",
          phone: "+1 234-567-8903",
          experience: "8 years",
          education: "MD, Johns Hopkins University"
        }
      ]);
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDoctorClick = (doctor) => {
    setSelectedDoctor(doctor);
  };

  const handleCloseDetails = () => {
    setSelectedDoctor(null);
  };

  const handleAddDoctor = () => {
    if (user?.type !== 'admin') {
      navigate('/login');
    } else {
      setShowAddDoctor(true);
    }
  };

  const handleNewDoctorChange = (e) => {
    const { name, value } = e.target;
    setNewDoctor(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitNewDoctor = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/api/doctors', newDoctor);
      setDoctors([...doctors, response.data]);
      setShowAddDoctor(false);
      setNewDoctor({
        name: '',
        email: '',
        specialization: '',
        licenseNumber: '',
        phone: '',
        experience: '',
        education: ''
      });
    } catch (error) {
      console.error('Error adding doctor:', error);
      alert('Failed to add doctor. Please try again.');
    }
  };

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="doctors-page">
      <Navbar />
      
      <section className="doctors-hero">
        <div className="doctors-container">
          <div className="doctors-header">
            <h1>Our Medical Team</h1>
            <div className="doctors-actions">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search doctors..."
                  value={searchTerm}
                  onChange={handleSearch}
                />
                <span className="search-icon">🔍</span>
              </div>
              {user?.type === 'admin' && (
                <button className="add-doctor-btn" onClick={handleAddDoctor}>
                  Add New Doctor
                </button>
              )}
            </div>
          </div>

          <div className="doctors-grid">
            {filteredDoctors.map(doctor => (
              <div
                key={doctor.id}
                className="doctor-card"
                onClick={() => handleDoctorClick(doctor)}
              >
                <div className="doctor-info">
                  <div className="doctor-header">
                    <h3>{doctor.name}</h3>
                    <span className="doctor-specialization">{doctor.specialization}</span>
                  </div>
                  
                  <div className="doctor-contact-info">
                    <div className="info-item">
                      <span className="info-label">Email:</span>
                      <span className="info-value">{doctor.email}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Phone:</span>
                      <span className="info-value">{doctor.phone}</span>
                    </div>
                  </div>

                  <div className="doctor-credentials">
                    <div className="info-item">
                      <span className="info-label">License:</span>
                      <span className="info-value">{doctor.licenseNumber}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Experience:</span>
                      <span className="info-value">{doctor.experience}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {selectedDoctor && (
            <div className="doctor-modal">
              <div className="doctor-modal-content">
                <button className="close-btn" onClick={handleCloseDetails}>×</button>
                <h2>Doctor Details</h2>
                <div className="doctor-details-grid">
                  <div className="detail-group">
                    <h3>Personal Information</h3>
                    <p><strong>Name:</strong> {selectedDoctor.name}</p>
                    <p><strong>Specialization:</strong> {selectedDoctor.specialization}</p>
                    <p><strong>License Number:</strong> {selectedDoctor.licenseNumber}</p>
                    <p><strong>Experience:</strong> {selectedDoctor.experience}</p>
                  </div>
                  <div className="detail-group">
                    <h3>Contact Information</h3>
                    <p><strong>Email:</strong> {selectedDoctor.email}</p>
                    <p><strong>Phone:</strong> {selectedDoctor.phone}</p>
                    <p><strong>Education:</strong> {selectedDoctor.education}</p>
                  </div>
                </div>
                <div className="doctor-actions">
                  <button className="schedule-btn">Schedule Appointment</button>
                  <button className="contact-btn">Contact Doctor</button>
                </div>
              </div>
            </div>
          )}

          {showAddDoctor && (
            <div className="add-doctor-modal">
              <div className="add-doctor-content">
                <button className="close-btn" onClick={() => setShowAddDoctor(false)}>×</button>
                <h2>Add New Doctor</h2>
                <form onSubmit={handleSubmitNewDoctor}>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={newDoctor.name}
                      onChange={handleNewDoctorChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={newDoctor.email}
                      onChange={handleNewDoctorChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Specialization</label>
                    <input
                      type="text"
                      name="specialization"
                      value={newDoctor.specialization}
                      onChange={handleNewDoctorChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>License Number</label>
                    <input
                      type="text"
                      name="licenseNumber"
                      value={newDoctor.licenseNumber}
                      onChange={handleNewDoctorChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={newDoctor.phone}
                      onChange={handleNewDoctorChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Experience</label>
                    <input
                      type="text"
                      name="experience"
                      value={newDoctor.experience}
                      onChange={handleNewDoctorChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Education</label>
                    <input
                      type="text"
                      name="education"
                      value={newDoctor.education}
                      onChange={handleNewDoctorChange}
                      required
                    />
                  </div>
                  <div className="form-actions">
                    <button type="button" className="cancel-btn" onClick={() => setShowAddDoctor(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="submit-btn">
                      Add Doctor
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Doctors; 