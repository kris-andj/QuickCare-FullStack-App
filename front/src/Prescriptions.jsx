import React, { useEffect, useState } from 'react';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #d5006d;
  border-radius: 8px;
  background-color: #f8f0f6;
`;

const PrescriptionCard = styled.li`
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(213, 0, 109, 0.08);
  padding: 16px 20px;
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
`;

const StatusBadge = styled.span`
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.85em;
  font-weight: 600;
  color: #fff;
  background: ${({ $status }) => {
    switch($status) {
      case 'ACTIVE': return '#1a7f1a';
      case 'EXPIRED': return '#d5006d';
      case 'RENEWAL_REQUESTED': return '#ff9800';
      case 'REJECTED': return '#000';
      default: return '#888';
    }
  }};
  text-transform: uppercase;
  margin-left: 10px;
`;

const RenewButton = styled.button`
  background-color: #d5006d;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 8px 12px;
  cursor: pointer;
  margin-top: 10px;
  align-self: flex-end;
  &:hover { background-color: #a4004f; }
`;

const Prescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  const getPrescriptions = async () => {
    try {
      const res = await fetch(`http://localhost:8080/prescriptions?patientId=${user.id}`, {
        headers: { 'Authorization': 'Bearer ' + token }
      });
      const data = await res.json();
      setPrescriptions(data);
    } catch (err) {
      console.error("Greška pri dohvatanju recepata:", err);
    }
  };

  useEffect(() => {
    if (user) getPrescriptions();
  }, []);

  const handleRenew = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/prescriptions/${id}`, {
        method: 'PATCH',
        headers: { 
          'Authorization': 'Bearer ' + token,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: 'RENEWAL_REQUESTED' })
      });
      if (res.ok) {
        alert("Zahtev za produženje je poslat.");
        getPrescriptions(); // Osveži listu
      }
    } catch (err) {
      alert("Greška pri slanju zahteva.");
    }
  };

  return (
    <Container>
      <h2>Moji Recepti</h2>
      {prescriptions.length === 0 && <p>Nemate recepata.</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {prescriptions.map((p) => (
          <PrescriptionCard key={p.id}>
            <div>
              <b>{p.medication}</b> – {p.dosage}
              <StatusBadge $status={p.status}>{p.status}</StatusBadge>
            </div>
            {p.doctorMessage && <div style={{color: '#d5006d', fontSize: '0.9em'}}>Poruka doktora: {p.doctorMessage}</div>}
            <div style={{fontSize: '0.8em', marginTop: '5px'}}>Ističe: {p.expirationDate}</div>
            
            {p.status === 'EXPIRED' && (
              <RenewButton onClick={() => handleRenew(p.id)}>Pošalji zahtev za produženje</RenewButton>
            )}
          </PrescriptionCard>
        ))}
      </ul>
    </Container>
  );
};

export default Prescriptions;