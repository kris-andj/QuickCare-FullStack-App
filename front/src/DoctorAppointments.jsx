import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { format } from 'date-fns';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #d5006d;
  border-radius: 8px;
  background-color: #f8f0f6;
`;

const AppointmentsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
`;

const AppointmentCard = styled.li`
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(213, 0, 109, 0.08);
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
`;

const DateText = styled.span`
  font-weight: 500;
  color: #d5006d;
`;

const StatusBadge = styled.span`
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.85em;
  font-weight: 600;
  color: #fff;
  background: ${({ $status }) =>
    $status === 'CONFIRMED' ? '#1a7f1a' : 
    $status === 'PENDING' ? '#ff9800' : 
    $status === 'COMPLETED' ? '#444' : 'red'};
  text-transform: uppercase;
  margin-left: 10px;
`;

const Button = styled.button`
  background-color: ${props => props.$secondary ? '#444' : '#d5006d'};
  color: white;
  border: none;
  border-radius: 4px;
  padding: 8px 14px;
  margin: 0 5px;
  cursor: pointer;
  font-weight: 500;
  &:hover { opacity: 0.8; }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  padding: 25px;
  border-radius: 10px;
  width: 400px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Input = styled.input`
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

const DoctorAppointments = ({ doctorId }) => {
  const [appointments, setAppointments] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null); 
  const [therapy, setTherapy] = useState({ medication: '', dosage: '', expirationDate: '', doctorMessage: '' });

  const token = localStorage.getItem('token');

  const fetchAppointments = async () => {
    const res = await fetch(`http://localhost:8080/appointments?doctorId=${doctorId}`, {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    const data = await res.json();
    
    setAppointments(data.filter(a => a.status !== 'REJECTED' && a.status !== 'CANCELED'));
  };

  useEffect(() => {
    fetchAppointments();
  }, [doctorId]);

  const handleDecision = async (id, status) => {
    await fetch(`http://localhost:8080/appointments/${id}`, {
      method: 'PATCH',
      headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    fetchAppointments();
  };

  const handleFinishExam = async () => {
    
    if (therapy.medication) {
      await fetch('http://localhost:8080/prescriptions', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorId: doctorId,
          patientId: selectedApp.patient.id,
          medication: therapy.medication,
          dosage: therapy.dosage,
          expirationDate: therapy.expirationDate,
          doctorMessage: therapy.doctorMessage
        })
      });
    }

    
    await handleDecision(selectedApp.id, 'COMPLETED');
    
    
    setSelectedApp(null);
    setTherapy({ medication: '', dosage: '', expirationDate: '', doctorMessage: '' });
    alert("Pregled uspešno završen i terapija je evidentirana.");
  };

  return (
    <Container>
      <h2>Moji zakazani pregledi</h2>
      {appointments.length === 0 && <p>Nema zakazanih pregleda.</p>}
      
      <AppointmentsList>
        {appointments.map((a) => {
          const isValidDate = a.date && !isNaN(new Date(a.date).getTime());
          return (
            <AppointmentCard key={a.id}>
              <Info>
                <DateText>
                  {isValidDate ? format(new Date(a.date), 'dd.MM.yyyy. HH:mm') : 'Nepoznat datum'}
                </DateText>
                <span>
                  Pacijent: <b>{a.patient?.name}</b>
                  <StatusBadge $status={a.status}>{a.status}</StatusBadge>
                </span>
              </Info>

              <div>
                {a.status === 'PENDING' && (
                  <>
                    <Button onClick={() => handleDecision(a.id, 'CONFIRMED')}>Prihvati</Button>
                    <Button $secondary onClick={() => handleDecision(a.id, 'REJECTED')}>Odbij</Button>
                  </>
                )}
                {a.status === 'CONFIRMED' && (
                  <Button onClick={() => setSelectedApp(a)}>Završi i propiši lek</Button>
                )}
              </div>
            </AppointmentCard>
          );
        })}
      </AppointmentsList>

      {/* MODAL ZA UNOS TERAPIJE NAKON PREGLEDA */}
      {selectedApp && (
        <ModalOverlay>
          <ModalContent>
            <h3>Završetak pregleda</h3>
            <p>Pacijent: <b>{selectedApp.patient.name}</b></p>
            
            <label>Lek:</label>
            <Input type="text" placeholder="Unesite ime leka" 
              onChange={e => setTherapy({...therapy, medication: e.target.value})} />
            
            <label>Doziranje:</label>
            <Input type="text" placeholder="Unesite dozu" 
              onChange={e => setTherapy({...therapy, dosage: e.target.value})} />
            
            <label>Istek recepta:</label>
            <Input type="date" 
              onChange={e => setTherapy({...therapy, expirationDate: e.target.value})} />

            <label>Napomena:</label>
            <Input type="text" placeholder="Napomena pacijentu" 
              onChange={e => setTherapy({...therapy, doctorMessage: e.target.value})} />

            <div style={{marginTop: '15px', display: 'flex', gap: '10px'}}>
              <Button onClick={handleFinishExam} style={{flex: 1}}>Sačuvaj i završi</Button>
              <Button $secondary onClick={() => setSelectedApp(null)}>Otkaži</Button>
            </div>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
};

export default DoctorAppointments;