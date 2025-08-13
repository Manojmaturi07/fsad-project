import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './AdminPage.css';
import Navbar from '../components/Navbar';

const AdminPage = () => {
  const { user, logout } = useAuth();
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    experience: '',
    education: '',
    email: '',
    phone: '',
    schedule: ''
  });

  const [stats] = useState({
    totalPatients: 1245,
    totalDoctors: 28,
    totalAppointments: 156,
    pendingAppointments: 43
  });

  const [recentAppointments] = useState([
    { id: 1, patientName: 'John Smith', doctorName: 'Dr. Johnson', date: '2023-04-16', time: '09:30 AM', status: 'Completed' },
    { id: 2, patientName: 'Sarah Williams', doctorName: 'Dr. Parker', date: '2023-04-16', time: '10:15 AM', status: 'Completed' },
    { id: 3, patientName: 'Michael Brown', doctorName: 'Dr. Taylor', date: '2023-04-16', time: '11:00 AM', status: 'In Progress' },
    { id: 4, patientName: 'Emily Davis', doctorName: 'Dr. Smith', date: '2023-04-16', time: '01:30 PM', status: 'Scheduled' },
    { id: 5, patientName: 'Robert Wilson', doctorName: 'Dr. Anderson', date: '2023-04-17', time: '09:00 AM', status: 'Scheduled' }
  ]);

  const [doctors, setDoctors] = useState([
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialization: "Cardiology",
      experience: "15 years",
      education: "MD, Harvard Medical School",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      email: "sarah.johnson@medicare.com",
      phone: "+1 (555) 123-4567",
      schedule: "Mon-Fri, 9:00 AM - 5:00 PM",
      patients: 2500,
      rating: 4.9
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialization: "Neurology",
      experience: "12 years",
      education: "MD, Stanford University",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      email: "michael.chen@medicare.com",
      phone: "+1 (555) 234-5678",
      schedule: "Mon-Thu, 8:00 AM - 4:00 PM",
      patients: 1800,
      rating: 4.8
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialization: "Pediatrics",
      experience: "10 years",
      education: "MD, Johns Hopkins University",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      email: "emily.rodriguez@medicare.com",
      phone: "+1 (555) 345-6789",
      schedule: "Tue-Sat, 10:00 AM - 6:00 PM",
      patients: 2200,
      rating: 4.9
    }
  ]);

  const handleViewProfile = (doctor) => {
    setSelectedDoctor(doctor);
    setShowProfile(true);
  };

  const handleCloseProfile = () => {
    setShowProfile(false);
    setSelectedDoctor(null);
  };

  const handleEditDoctor = (doctor) => {
    setEditingDoctor(doctor);
    setFormData({
      name: doctor.name,
      specialization: doctor.specialization,
      experience: doctor.experience,
      education: doctor.education,
      email: doctor.email,
      phone: doctor.phone,
      schedule: doctor.schedule
    });
    setShowEditModal(true);
  };

  const handleDeleteDoctor = (doctorId) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      setDoctors(doctors.filter(doctor => doctor.id !== doctorId));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    const updatedDoctor = {
      ...editingDoctor,
      ...formData
    };
    setDoctors(doctors.map(doctor => 
      doctor.id === updatedDoctor.id ? updatedDoctor : doctor
    ));
    setShowEditModal(false);
    setEditingDoctor(null);
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditingDoctor(null);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="admin-page">
      <Navbar />

      {/* Admin Content */}
      <div className="admin-content">
        <div className="admin-header">
          <div className="search-bar">
            <input type="text" placeholder="Search..." />
            <button type="submit"><i className="search-icon"></i></button>
          </div>
          <div className="admin-profile">
            <span className="notification-icon">
              <span className="notification-badge">3</span>
            </span>
            <div className="admin-avatar">
              <img src={user?.photoURL || "https://via.placeholder.com/40"} alt={user?.displayName || "Admin"} />
            </div>
            <span className="admin-name">{user?.displayName || "Admin User"}</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="admin-tabs">
          <button 
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`tab-btn ${activeTab === 'doctors' ? 'active' : ''}`}
            onClick={() => setActiveTab('doctors')}
          >
            Doctors
          </button>
          <button 
            className={`tab-btn ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            Appointments
          </button>
          <button 
            className={`tab-btn ${activeTab === 'patients' ? 'active' : ''}`}
            onClick={() => setActiveTab('patients')}
          >
            Patients
          </button>
          <button 
            className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            Settings
          </button>
        </div>

        {activeTab === 'dashboard' && (
          <div className="dashboard-content">
            <h1>Dashboard</h1>
            <div className="stats-container">
              <div className="stat-card">
                <div className="stat-card-inner">
                  <div className="stat-icon patients-icon"></div>
                  <div className="stat-data">
                    <h3>{stats.totalPatients}</h3>
                    <p>Total Patients</p>
                  </div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-card-inner">
                  <div className="stat-icon doctors-icon"></div>
                  <div className="stat-data">
                    <h3>{stats.totalDoctors}</h3>
                    <p>Doctors</p>
                  </div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-card-inner">
                  <div className="stat-icon appointments-icon"></div>
                  <div className="stat-data">
                    <h3>{stats.totalAppointments}</h3>
                    <p>Total Appointments</p>
                  </div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-card-inner">
                  <div className="stat-icon pending-icon"></div>
                  <div className="stat-data">
                    <h3>{stats.pendingAppointments}</h3>
                    <p>Pending Appointments</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="recent-appointments">
              <div className="section-header">
                <h2>Recent Appointments</h2>
                <button className="view-all-btn">View All</button>
              </div>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Patient Name</th>
                      <th>Doctor</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentAppointments.map(appointment => (
                      <tr key={appointment.id}>
                        <td>{appointment.patientName}</td>
                        <td>{appointment.doctorName}</td>
                        <td>{appointment.date}</td>
                        <td>{appointment.time}</td>
                        <td>
                          <span className={`status-badge ${appointment.status.toLowerCase().replace(' ', '-')}`}>
                            {appointment.status}
                          </span>
                        </td>
                        <td>
                          <button className="action-btn edit-btn" title="Edit"></button>
                          <button className="action-btn delete-btn" title="Delete"></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="doctor-list">
              <div className="section-header">
                <h2>Doctors Overview</h2>
                <button className="view-all-btn">View All</button>
              </div>
              <div className="doctors-grid">
                {doctors.map((doctor) => (
                  <div key={doctor.id} className="doctor-card">
                    <div className="doctor-image">
                      <img src={doctor.image} alt={doctor.name} />
                    </div>
                    <div className="doctor-info">
                      <h3>{doctor.name}</h3>
                      <p className="specialization">{doctor.specialization}</p>
                      <p className="experience">{doctor.experience} Experience</p>
                      <div className="rating">
                        <span>★</span> {doctor.rating}
                      </div>
                      <button 
                        className="view-profile-btn"
                        onClick={() => handleViewProfile(doctor)}
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="appointments-content">
            <h1>Appointments Management</h1>
            <p>This section would contain appointment management functionality.</p>
          </div>
        )}

        {activeTab === 'doctors' && (
          <div className="doctors-content">
            <div className="section-header">
              <h1>Doctors Management</h1>
              <button className="add-doctor-btn">Add New Doctor</button>
            </div>
            <div className="doctors-grid">
              {doctors.map((doctor) => (
                <div key={doctor.id} className="doctor-card">
                  <div className="doctor-image">
                    <img src={doctor.image} alt={doctor.name} />
                  </div>
                  <div className="doctor-info">
                    <h3>{doctor.name}</h3>
                    <p className="specialization">{doctor.specialization}</p>
                    <p className="experience">{doctor.experience} Experience</p>
                    <div className="rating">
                      <span>★</span> {doctor.rating}
                    </div>
                    <div className="doctor-actions">
                      <button 
                        className="edit-btn"
                        onClick={() => handleEditDoctor(doctor)}
                      >
                        Edit
                      </button>
                      <button 
                        className="delete-btn"
                        onClick={() => handleDeleteDoctor(doctor.id)}
                      >
                        Delete
                      </button>
                      <button 
                        className="view-profile-btn"
                        onClick={() => handleViewProfile(doctor)}
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="patients-content">
            <h1>Patients Management</h1>
            <p>This section would contain patient management functionality.</p>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="settings-content">
            <h1>Settings</h1>
            <p>This section would contain system settings.</p>
          </div>
        )}
      </div>

      {showProfile && selectedDoctor && (
        <div className="profile-modal">
          <div className="profile-content">
            <button className="close-btn" onClick={handleCloseProfile}>×</button>
            <div className="profile-header">
              <img src={selectedDoctor.image} alt={selectedDoctor.name} />
              <div className="profile-title">
                <h2>{selectedDoctor.name}</h2>
                <p className="specialization">{selectedDoctor.specialization}</p>
              </div>
            </div>
            <div className="profile-details">
              <div className="detail-group">
                <h3>Education</h3>
                <p>{selectedDoctor.education}</p>
              </div>
              <div className="detail-group">
                <h3>Experience</h3>
                <p>{selectedDoctor.experience}</p>
              </div>
              <div className="detail-group">
                <h3>Contact Information</h3>
                <p>Email: {selectedDoctor.email}</p>
                <p>Phone: {selectedDoctor.phone}</p>
              </div>
              <div className="detail-group">
                <h3>Schedule</h3>
                <p>{selectedDoctor.schedule}</p>
              </div>
              <div className="detail-group">
                <h3>Statistics</h3>
                <p>Total Patients: {selectedDoctor.patients}</p>
                <p>Rating: {selectedDoctor.rating} / 5.0</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {showEditModal && editingDoctor && (
        <div className="edit-modal">
          <div className="edit-content">
            <button className="close-btn" onClick={handleCloseEditModal}>×</button>
            <h2>Edit Doctor</h2>
            <form onSubmit={handleSaveEdit}>
              <div className="form-group">
                <label>Name:</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Specialization:</label>
                <input 
                  type="text" 
                  name="specialization" 
                  value={formData.specialization}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Experience:</label>
                <input 
                  type="text" 
                  name="experience" 
                  value={formData.experience}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Education:</label>
                <input 
                  type="text" 
                  name="education" 
                  value={formData.education}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Phone:</label>
                <input 
                  type="tel" 
                  name="phone" 
                  value={formData.phone}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Schedule:</label>
                <input 
                  type="text" 
                  name="schedule" 
                  value={formData.schedule}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="save-btn">Save Changes</button>
                <button type="button" className="cancel-btn" onClick={handleCloseEditModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage; 