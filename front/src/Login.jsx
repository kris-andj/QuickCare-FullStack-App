import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';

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
  transition: background-color 0.3s;
  margin-top: 10px;
  width: 100%;

  &:hover {
    background-color: #a4004f;
  }
`;

const TabButton = styled.button`
  background: ${({ active }) => (active === 'true' ? '#d5006d' : '#fff')};
  color: ${({ active }) => (active === 'true' ? '#fff' : '#d5006d')};
  border: 1px solid #d5006d;
  border-radius: 4px 4px 0 0;
  padding: 8px 16px;
  margin-right: 4px;
  cursor: pointer;
`;

const StyledLink = styled(Link)`
  color: #d5006d;
  text-decoration: underline;
  font-weight: 500;
  transition: color 0.2s;

  &:hover {
    color: #a4004f;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 8px;
  margin: 8px 0;
  box-sizing: border-box;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

const Login = ({ onLogin }) => {
  const [tab, setTab] = useState('patient');
  const [email, setEmail] = useState('');
  const [healthCardNumber, setHealthCardNumber] = useState('');
  const [license, setLicense] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    
    setIsAdmin(value === 'admin@quickcare.rs');
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    
    let body = { email };
    if (isAdmin) {
      body.password = password;
    } else if (tab === 'patient') {
      body.healthCardNumber = healthCardNumber;
    } else {
      body.license = license;
    }

    try {
      
      const res = await fetch('http://localhost:8080/auth/login', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json' 
          
        },
        body: JSON.stringify(body)
      });

      const data = await res.json(); 

      if (res.ok && data.token) {
        
        localStorage.setItem('token', data.token);
        
        localStorage.setItem('user', JSON.stringify(data.user));
        
        
        onLogin(data);
        navigate('/');
      } else {
        alert(data.message || 'Neispravni podaci!');
      }
    } catch (err) {
      console.error("Greška pri logovanju:", err);
      alert("Serverska greška ili backend nije pokrenut.");
    }
  };

  return (
    <Container>
      <div style={{ display: 'flex', marginBottom: '16px' }}>
        <TabButton
          type="button"
          active={(tab === 'patient' && !isAdmin).toString()}
          onClick={() => { setTab('patient'); setIsAdmin(false); }}
        >
          Pacijent
        </TabButton>
        <TabButton
          type="button"
          active={(tab === 'doctor' && !isAdmin).toString()}
          onClick={() => { setTab('doctor'); setIsAdmin(false); }}
        >
          Doktor
        </TabButton>
      </div>

      <h2>Prijava {isAdmin ? "(Admin)" : ""}</h2>
      <form onSubmit={handleLogin}>
        <Input
          type="email"
          placeholder="Email adresa"
          value={email}
          onChange={handleEmailChange}
          required
        />

        {isAdmin ? (
          <Input
            type="password"
            placeholder="Lozinka (Admin)"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        ) : tab === 'patient' ? (
          <Input
            type="text"
            placeholder="Broj zdravstvene knjižice"
            value={healthCardNumber}
            onChange={(e) => setHealthCardNumber(e.target.value)}
            required
          />
        ) : (
          <Input
            type="text"
            placeholder="Broj licence (Doktor)"
            value={license}
            onChange={(e) => setLicense(e.target.value)}
            required
          />
        )}

        <Button type="submit">Prijavi se</Button>
      </form>

      <p style={{ marginTop: '15px', fontSize: '14px' }}>
        Nemate nalog? <StyledLink to="/register">Registrujte se ovde</StyledLink>
      </p>
    </Container>
  );
};

export default Login;