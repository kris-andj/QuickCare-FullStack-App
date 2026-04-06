import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './Home';
import Navbar from './Navbar';
import Prescriptions from './Prescriptions';
import Register from './Register';
import Login from './Login';
import ScheduleAppointment from './ScheduleAppointment';
import PrescriptionRequests from './PrescriptionRequests'; 
import DoctorAppointments from './DoctorAppointments'; 
import MyAppointments from './MyAppointments'; 
import About from './About'; 
import AdminPanel from './AdminPanel'; 

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);

  console.log(currentUser)

  
  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) setCurrentUser(JSON.parse(user));
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user.user);
    localStorage.setItem('currentUser', JSON.stringify(user.user));
    localStorage.setItem('token', user.token);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
  };

  return (
    <Router>
      <Navbar currentUser={currentUser} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Patient: prescriptions */}
        <Route
          path="/prescriptions"
          element={
            currentUser && currentUser.role === 'PATIENT' ? (
              <Prescriptions userId={currentUser.id} />
            ) : (
              <div>Access allowed only for patients.</div>
            )
          }
        />

        {/* Patient: schedule appointment */}
        <Route
          path="/schedule"
          element={
            currentUser && currentUser.role === 'PATIENT' ? (
              <ScheduleAppointment userId={currentUser.id} />
            ) : (
              <div>Access allowed only for patients.</div>
            )
          }
        />

        {/* Patient: view own appointments */}
        <Route
          path="/my-appointments"
          element={
            currentUser && currentUser.role === 'PATIENT' ? (
              <MyAppointments userId={currentUser.id} />
            ) : (
              <div>Access allowed only for patients.</div>
            )
          }
        />

        {/* General practitioner (id: 8) sees prescription requests */}
        <Route
          path="/requests"
          element={
            currentUser && currentUser.role === 'DOCTOR' ? (
              <PrescriptionRequests doctorId={currentUser.id} />
            ) : (
              <div>Access allowed only for the general practitioner.</div>
            )
          }
        />

        {/* Other doctors (specialists) see their appointments */}
        <Route
          path="/doctor-appointments"
          element={
            currentUser && currentUser.role === 'DOCTOR' ? (
              <DoctorAppointments doctorId={currentUser.id} />
            ) : (
              <div>Access allowed only for specialists.</div>
            )
          }
        />

        {/* Admin panel */}
        <Route
          path="/admin"
          element={
            currentUser && currentUser.role === 'ADMIN' ? (
              <AdminPanel />
            ) : (
              <div>Access allowed only for administrator.</div>
            )
          }
        />

        {/* Registration and login */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
};

export default App;