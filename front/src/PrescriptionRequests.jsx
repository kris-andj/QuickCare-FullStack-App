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

const RequestCard = styled.div`
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
  border-left: 5px solid #d5006d;
`;

const Button = styled.button`
  background-color: ${props => props.$reject ? '#444' : '#d5006d'};
  color: white;
  border: none;
  border-radius: 4px;
  padding: 8px 15px;
  margin: 5px;
  cursor: pointer;
  &:hover { opacity: 0.8; }
`;

const PrescriptionRequests = () => {
  const [requests, setRequests] = useState([]);
  const token = localStorage.getItem('token');

  const fetchRequests = async () => {
    
    const res = await fetch('http://localhost:8080/prescriptions?status=RENEWAL_REQUESTED', {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    const data = await res.json();
    setRequests(data);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleAction = async (id, newStatus) => {
    const message = document.getElementById(`msg-${id}`).value;
    try {
      const res = await fetch(`http://localhost:8080/prescriptions/${id}`, {
        method: 'PATCH',
        headers: { 
          'Authorization': 'Bearer ' + token, 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify({ 
          status: newStatus, 
          doctorMessage: message 
        }),
      });
      if (res.ok) {
        setRequests(requests.filter(r => r.id !== id));
      }
    } catch (err) {
      console.error("Greška:", err);
    }
  };

  

  return (
    <Container>
      <h2>Zahtevi za produženje recepata</h2>
      {requests.length === 0 && <p>Nema novih zahteva.</p>}
      {requests.map(req => (
        <RequestCard key={req.id}>
          <p>
            Pacijent: <b>{req.patient?.name}</b> (Karton: {req.patient?.healthCardNumber})<br />
            Lek: <b>{req.medication}</b> <br />
            Doza: {req.dosage}
          </p>
          <input 
            type="text" 
            placeholder="Opciona poruka pacijentu" 
            id={`msg-${req.id}`} 
            style={{width: '100%', marginBottom: '10px', padding: '5px'}}
          />
          <Button onClick={() => handleAction(req.id, 'ACTIVE')}>Odobri</Button>
          <Button $reject onClick={() => handleAction(req.id, 'CANCELED')}>Odbij</Button>
        </RequestCard>
      ))}
    </Container>
  );
};

export default PrescriptionRequests;