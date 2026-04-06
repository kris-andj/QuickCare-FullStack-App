import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import healthcare from './assets/healthcare.png';

const Nav = styled.nav`
  background-color: #d5006d;
  padding: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  margin: 0 15px;
  font-size: 1.2rem;

  &:hover {
    text-decoration: underline;
  }
`;

const LogoImg = styled.img`
  width: 40px;
  height: 40px;
  margin-right: 10px;
  vertical-align: middle;
`;

const AppName = styled.span`
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  vertical-align: middle;
`;

const Navbar = ({ currentUser, onLogout }) => (
  <Nav>
    <div>
      <NavLink to="/" style={{ display: 'flex', alignItems: 'center' }}>
        <LogoImg src={healthcare} alt="QuickCare Logo" />
        <AppName>QuickCare</AppName>
      </NavLink>
      <NavLink to="/about">About Us</NavLink>
      {/* Patient */}
      {currentUser && currentUser.role === 'PATIENT' && (
        <>
          <NavLink to="/prescriptions">Prescriptions</NavLink>
          <NavLink to="/schedule">Book Appointment</NavLink>
          <NavLink to="/my-appointments">My Appointments</NavLink>
        </>
      )}
      {/* General practitioner */}
      {currentUser && currentUser.role === 'DOCTOR' && (
        <NavLink to="/requests">Prescription Requests</NavLink>
      )}
      {/* Other doctors (specialists) */}
      {currentUser && currentUser.role === 'DOCTOR' && (
        <NavLink to="/doctor-appointments">My Appointments</NavLink>
      )}
      {/* Admin */}
      {currentUser && currentUser.role === 'ADMIN' && (
        <NavLink to="/admin">Admin Panel</NavLink>
      )}
    </div>
    <div>
      {currentUser ? (
        <>
          <span style={{ color: 'white', marginRight: '10px' }}>
            {currentUser.name}
          </span>
          <button
            onClick={onLogout}
            style={{
              background: '#fff',
              color: '#d5006d',
              border: 'none',
              borderRadius: '4px',
              padding: '6px 12px',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            Logout
          </button>
        </>
      ) : (
        <NavLink to="/login" title="Login">
          👤
        </NavLink>
      )}
    </div>
  </Nav>
);

export default Navbar;