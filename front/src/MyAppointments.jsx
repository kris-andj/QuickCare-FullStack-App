import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { format } from 'date-fns';

const Container = styled.div`
  max-width: 600px;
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

const DateText = styled.span`
  font-weight: 500;
  color: #d5006d;
`;

const StatusBadge = styled.span`
  padding: 6px 14px;
  border-radius: 16px;
  font-size: 0.95em;
  font-weight: 600;
  color: #fff;
  background: ${({ $status }) =>
    $status === 'confirmed'
      ? '#1a7f1a'
      : $status === 'pending'
      ? '#ff9800'
      : $status === 'rejected'
      ? 'red'
      : 'red'};
  text-transform: capitalize;
`;

const StatusText = styled.span`
  margin-left: 10px;
  font-size: 0.98em;
  font-weight: 500;
  color: ${({ $status }) =>
    $status === 'confirmed'
      ? '#1a7f1a'
      : $status === 'pending'
      ? '#ff9800'
      : $status === 'rejected'
      ? 'red'
      : '#888'};
`;

const MyAppointments = ({ userId }) => {
  const [appointments, setAppointments] = useState([]);
  useEffect(() => {
    const fetchAppointments = async () => {
      const res = await fetch(`http://localhost:8080/appointments?patientId=${userId}`, {headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }});
      const data = await res.json();
      setAppointments(data);
    };
    fetchAppointments();
  }, [userId]);

  const getStatusText = (status) => {
    if (status === 'confirmed') return 'Your appointment is confirmed.';
    if (status === 'rejected') return 'Rejected, please schedule again.';
    return 'Waiting for doctor confirmation.';
  };

  return (
    <Container>
      <h2>My Appointments</h2>
      <AppointmentsList>
        {appointments.map((a) => {
          const isValidDate = a.date && !isNaN(new Date(a.date).getTime());
          return (
            <AppointmentCard key={a.id}>
              <DateText>
                {isValidDate
                  ? format(new Date(a.date), 'dd.MM.yyyy. HH:mm')
                  : 'Unknown date'}
              </DateText>
              <div>
                <StatusBadge $status={a.status}>{a.status}</StatusBadge>
                <StatusText $status={a.status}>{getStatusText(a.status)}</StatusText>
              </div>
            </AppointmentCard>
          );
        })}
      </AppointmentsList>
    </Container>
  );
};

export default MyAppointments;