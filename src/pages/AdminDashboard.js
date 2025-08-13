import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/AdminDashboard.css';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('doctors');
  const [searchTerm, setSearchTerm] = useState('');
  const [newSignUps, setNewSignUps] = useState({
    patients: [],
    doctors: []
  });

  // Sample data - In a real application, this would come from an API
  const [doctors] = useState([
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      department: 'Cardiology',
      email: 'sarah.johnson@medicare.com',
      phone: '(555) 123-4567',
      status: 'Active',
      signUpDate: '2024-03-15'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Neurologist',
      department: 'Neurology',
      email: 'michael.chen@medicare.com',
      phone: '(555) 234-5678',
      status: 'Active',
      signUpDate: '2024-03-14'
    }
  ]);

  const [patients] = useState([
    {
      id: 1,
      name: 'John Smith',
      age: 45,
      gender: 'Male',
      email: 'john.smith@email.com',
      phone: '(555) 987-6543',
      lastVisit: '2024-02-15',
      status: 'Active',
      signUpDate: '2024-03-15'
    },
    {
      id: 2,
      name: 'Emily Davis',
      age: 32,
      gender: 'Female',
      email: 'emily.davis@email.com',
      phone: '(555) 876-5432',
      lastVisit: '2024-02-10',
      status: 'Active',
      signUpDate: '2024-03-14'
    }
  ]);

  useEffect(() => {
    if (!user || user.type !== 'admin') {
      navigate('/admin-login');
    }
  }, [user, navigate]);

  useEffect(() => {
    // Filter new sign-ups (within the last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const newDoctors = doctors.filter(doctor => 
      new Date(doctor.signUpDate) >= sevenDaysAgo
    );

    const newPatients = patients.filter(patient => 
      new Date(patient.signUpDate) >= sevenDaysAgo
    );

    setNewSignUps({
      patients: newPatients,
      doctors: newDoctors
    });
  }, [doctors, patients]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/admin-login');
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  };

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-dashboard">
      <Navbar />
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>

        {/* New Sign-ups Section */}
        <div className="new-signups-section">
          <h2>New Sign-ups (Last 7 Days)</h2>
          <div className="signups-grid">
            <div className="signups-card">
              <h3>New Doctors</h3>
              <div className="signups-list">
                {newSignUps.doctors.map(doctor => (
                  <div key={doctor.id} className="signup-item">
                    <div className="signup-info">
                      <h4>{doctor.name}</h4>
                      <p>{doctor.specialty}</p>
                      <p className="signup-date">Joined: {doctor.signUpDate}</p>
                    </div>
                    <button className="action-btn view">View Details</button>
                  </div>
                ))}
                {newSignUps.doctors.length === 0 && (
                  <p className="no-signups">No new doctor sign-ups</p>
                )}
              </div>
            </div>

            <div className="signups-card">
              <h3>New Patients</h3>
              <div className="signups-list">
                {newSignUps.patients.map(patient => (
                  <div key={patient.id} className="signup-item">
                    <div className="signup-info">
                      <h4>{patient.name}</h4>
                      <p>{patient.gender}, {patient.age} years</p>
                      <p className="signup-date">Joined: {patient.signUpDate}</p>
                    </div>
                    <button className="action-btn view">View Details</button>
                  </div>
                ))}
                {newSignUps.patients.length === 0 && (
                  <p className="no-signups">No new patient sign-ups</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-tabs">
          <button
            className={`tab-btn ${activeTab === 'doctors' ? 'active' : ''}`}
            onClick={() => setActiveTab('doctors')}
          >
            Doctors
          </button>
          <button
            className={`tab-btn ${activeTab === 'patients' ? 'active' : ''}`}
            onClick={() => setActiveTab('patients')}
          >
            Patients
          </button>
        </div>

        <div className="search-bar">
          <input
            type="text"
            placeholder={`Search ${activeTab}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="data-table">
          {activeTab === 'doctors' ? (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Specialty</th>
                  <th>Department</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Sign-up Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDoctors.map(doctor => (
                  <tr key={doctor.id}>
                    <td>{doctor.id}</td>
                    <td>{doctor.name}</td>
                    <td>{doctor.specialty}</td>
                    <td>{doctor.department}</td>
                    <td>{doctor.email}</td>
                    <td>{doctor.phone}</td>
                    <td>
                      <span className={`status ${doctor.status.toLowerCase()}`}>
                        {doctor.status}
                      </span>
                    </td>
                    <td>{doctor.signUpDate}</td>
                    <td>
                      <button className="action-btn edit">Edit</button>
                      <button className="action-btn delete">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Last Visit</th>
                  <th>Sign-up Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map(patient => (
                  <tr key={patient.id}>
                    <td>{patient.id}</td>
                    <td>{patient.name}</td>
                    <td>{patient.age}</td>
                    <td>{patient.gender}</td>
                    <td>{patient.email}</td>
                    <td>{patient.phone}</td>
                    <td>{patient.lastVisit}</td>
                    <td>{patient.signUpDate}</td>
                    <td>
                      <span className={`status ${patient.status.toLowerCase()}`}>
                        {patient.status}
                      </span>
                    </td>
                    <td>
                      <button className="action-btn edit">Edit</button>
                      <button className="action-btn delete">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard; 