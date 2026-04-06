import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import DatePicker, { registerLocale } from 'react-datepicker';
import { format, isBefore, isSameDay, setHours, setMinutes, getHours, getMinutes } from 'date-fns';
import sr from 'date-fns/locale/sr';
import { fetchUsers, fetchAppointments, addAppointment } from './api';

registerLocale('sr', sr);

const Container = styled.div`
  max-width: 600px;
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

  &:hover {
    background-color: #a4004f;
  }
`;

const SuccessCard = styled.div`
  background: #e6ffe6;
  color: #1a7f1a;
  border: 1px solid #1a7f1a;
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 20px;
  font-weight: 500;
  position: relative;
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 8px;
  right: 12px;
  background: transparent;
  color: #1a7f1a;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
`;

const ErrorMsg = styled.div`
  color: #d5006d;
  background: #ffeef8;
  border: 1px solid #d5006d;
  border-radius: 8px;
  padding: 8px 12px;
  margin-bottom: 12px;
  font-weight: 500;
`;

const ScheduleAppointment = ({ userId }) => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [clinics, setClinics] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successInfo, setSuccessInfo] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    const getDoctors = async () => {
      const users = await fetchUsers();
      const doctorsList = users.filter(user => user.role === 'DOCTOR');
      setDoctors(doctorsList);
    };

    const getAppointments = async () => {
      const data = await fetchAppointments(userId);
      setAppointments(data);
    };

    const getClinics = async () => {
      const res = await fetch('http://localhost:8080/clinics', {headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }});
      const data = await res.json();
      setClinics(data);
    };

    getDoctors();
    getAppointments();
    getClinics();
  }, [userId]);

  
  const busyTimes = appointments
    .filter(a => a.doctorId === selectedDoctor)
    .map(a => format(new Date(a.date), 'yyyy-MM-dd HH:mm'));

 
  const isTimeBusy = (date) => {
    return busyTimes.includes(format(date, 'yyyy-MM-dd HH:mm'));
  };

  
  const filterTime = (date) => {
    const hour = getHours(date);
    return hour >= 15 && hour <= 20;
  };


  const filterDate = (date) => {
    const today = new Date();
    today.setHours(0,0,0,0);
    return isBefore(today, date);
  };

  const handleSchedule = async () => {
    setError('');
    if (!selectedDoctor || !selectedDate) {
      setError('Please select a doctor and date.');
      return;
    }
    if (isTimeBusy(selectedDate)) {
      setError('Selected time slot is already taken!');
      return;
    }
    const clinic = clinics[0];

    const newAppointment = {
      doctorId: selectedDoctor,
      patientId: userId,
      date: selectedDate,
      status: 'PENDING',
    };
    await addAppointment(newAppointment);
    setAppointments([...appointments, newAppointment]);
    setSelectedDoctor('');
    setSelectedDate(null);

    setSuccessInfo({
      date: selectedDate,
      clinic: clinic ? clinic.name : 'Clinic',
      address: clinic ? clinic.address : 'Address',
    });
    setShowSuccess(true);

    setTimeout(() => setShowSuccess(false), 6000);
  };

  return (
    <Container>
      {showSuccess && (
        <SuccessCard>
          <CloseBtn onClick={() => setShowSuccess(false)}>&times;</CloseBtn>
          <div>
            <b>Appointment successfully scheduled!</b>
          </div>
          <div>
            You have scheduled an appointment for: <b>
              {successInfo.date ? format(new Date(successInfo.date), 'dd.MM.yyyy. HH:mm') : ''}
            </b>
          </div>
          <div>
            Clinic: <b>{successInfo.clinic}</b> <br />
            Address: <b>{successInfo.address}</b>
          </div>
          <div style={{ marginTop: 8 }}>
            You will soon receive further information and confirmation by email.
          </div>
        </SuccessCard>
      )}

      <h2>Book an Appointment</h2>
      {error && <ErrorMsg>{error}</ErrorMsg>}
      <div>
        <label htmlFor="doctor">Select doctor:</label>
        <select
          id="doctor"
          value={selectedDoctor}
          onChange={(e) => setSelectedDoctor(e.target.value)}
          required
        >
          <option value="">Select doctor</option>
          {doctors.map((doctor) => (
            <option key={doctor.id} value={doctor.id}>
              {doctor.name} - {doctor.specialization}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="date">Select date and time:</label>
        <DatePicker
          id="date"
          selected={selectedDate}
          onChange={date => setSelectedDate(date)}
          showTimeSelect
          timeFormat="HH:mm"
          timeIntervals={30}
          timeCaption="Time"
          dateFormat="dd.MM.yyyy. HH:mm"
          minDate={new Date(Date.now() + 24 * 60 * 60 * 1000)} // from tomorrow
          filterDate={filterDate}
          filterTime={filterTime}
          locale="sr"
          placeholderText="Select date and time"
          excludeTimes={
            appointments
              .filter(a =>
                a.doctorId === selectedDoctor &&
                isSameDay(new Date(a.date), selectedDate || new Date())
              )
              .map(a => setHours(setMinutes(new Date(a.date), getMinutes(new Date(a.date))), getHours(new Date(a.date))))
          }
          dayClassName={date =>
            !filterDate(date)
              ? 'react-datepicker__day--disabled'
              : ''
          }
          timeClassName={time =>
            isTimeBusy(time)
              ? 'react-datepicker__time--disabled'
              : ''
          }
        />
      </div>
      <Button onClick={handleSchedule}>Book appointment</Button>
    </Container>
  );
};

export default ScheduleAppointment;