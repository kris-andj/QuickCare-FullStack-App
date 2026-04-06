import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const Container = styled.div`
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #d5006d;
  border-radius: 8px;
  background-color: #f8f0f6;
`;

const Button = styled.button`
  background-color: #d5006d;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 10px 20px;
  cursor: pointer;
  width: 100%;
  margin-top: 10px;

  &:hover {
    background-color: #a4004f;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 8px;
  margin: 8px 0;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-sizing: border-box;
`;

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [healthCardNumber, setHealthCardNumber] = useState('');
  const [role, setRole] = useState('PATIENT');
  const [license, setLicense] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [password, setPassword] = useState(''); 
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const newUser = {
      name,
      email,
      role,
      password: (role === 'DOCTOR' || role === 'ADMIN') ? password : undefined,
      license: role === 'DOCTOR' ? license : undefined,
      specialization: role === 'DOCTOR' ? specialization : undefined,
      healthCardNumber: role === 'PATIENT' ? healthCardNumber : undefined
    };

    try {
      const res = await fetch('http://localhost:8080/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(newUser),
      });

      if (res.ok) {
        alert("Registracija uspešna!");
        navigate('/login');
      } else {
        alert("Greška pri registraciji!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Container>
      <h2>Registracija</h2>
      <form onSubmit={handleRegister}>
        <Input type="text" placeholder="Ime i prezime" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        
        {role !== 'PATIENT' && (
          <Input type="password" placeholder="Lozinka" value={password} onChange={(e) => setPassword(e.target.value)} required />
        )}

        {role === 'PATIENT' && (
          <Input type="text" placeholder="Broj zdravstvene knjižice" value={healthCardNumber} onChange={(e) => setHealthCardNumber(e.target.value)} required />
        )}

        <div style={{margin: '10px 0'}}>
          
          <label>
            <input type="radio" value="PATIENT" checked={role === 'PATIENT'} onChange={() => setRole('PATIENT')} /> Pacijent
          </label>
          <label style={{marginLeft: '10px'}}>
            <input type="radio" value="DOCTOR" checked={role === 'DOCTOR'} onChange={() => setRole('DOCTOR')} /> Doktor
          </label>
        </div>

        {role === 'DOCTOR' && (
          <>
            <Input type="text" placeholder="Licenca" value={license} onChange={(e) => setLicense(e.target.value)} required />
            <Input type="text" placeholder="Specijalizacija" value={specialization} onChange={(e) => setSpecialization(e.target.value)} required />
          </>
        )}
        <Button type="submit">Registruj se</Button>
      </form>
    </Container>
  );
};

export default Register;