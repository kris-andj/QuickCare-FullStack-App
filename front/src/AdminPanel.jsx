import React, { useEffect, useState } from "react";
import styled from "styled-components";

const PanelContainer = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 30px 20px;
  background: #f8f0f6;
  border-radius: 10px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 32px;
  th,
  td {
    border: 1px solid #d5006d;
    padding: 8px;
    text-align: left;
  }
  th {
    background: #d5006d;
    color: #fff;
  }
`;

const Button = styled.button`
  background-color: #d5006d;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 6px 12px;
  margin: 0 4px;
  cursor: pointer;
  &:hover {
    background-color: #a4004f;
  }
`;

const AdminPanel = () => {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);

  
  const getHeaders = () => ({
    'Authorization': 'Bearer ' + localStorage.getItem('token'),
    'Content-Type': 'application/json'
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = { 'Authorization': 'Bearer ' + localStorage.getItem('token') };

        const resDoctors = await fetch("http://localhost:8080/users?role=DOCTOR", { headers });
        const dataDoctors = await resDoctors.json();
        setDoctors(dataDoctors);

        const resAppointments = await fetch("http://localhost:8080/appointments", { headers });
        const dataAppointments = await resAppointments.json();
        setAppointments(dataAppointments);

        const resPrescriptions = await fetch("http://localhost:8080/prescriptions", { headers });
        const dataPrescriptions = await resPrescriptions.json();
        setPrescriptions(dataPrescriptions);
      } catch (err) {
        console.error("Greška pri učitavanju podataka:", err);
      }
    };
    fetchData();
  }, []);

  
  const handleApprove = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/users/${id}`, {
        method: "PATCH",
        headers: getHeaders(),
        body: JSON.stringify({ approved: true }), // UserApprovalRequest na backendu
      });
      
      if (res.ok) {
        setDoctors(doctors.map((d) => (d.id === id ? { ...d, approved: true } : d)));
      }
    } catch (err) {
      console.error("Greška pri odobravanju:", err);
    }
  };

  
  const handleDeleteDoctor = async (id) => {
    if (!window.confirm("Da li ste sigurni da želite da obrišete ovog korisnika?")) return;
    await fetch(`http://localhost:8080/users/${id}`, {
      method: "DELETE",
      headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') },
    });
    setDoctors(doctors.filter((d) => d.id !== id));
  };

  
  const handleDeleteAppointment = async (id) => {
    await fetch(`http://localhost:8080/appointments/${id}`, {
      method: "DELETE",
      headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') },
    });
    setAppointments(appointments.filter((a) => a.id !== id));
  };

  
  const handleDeletePrescription = async (id) => {
    await fetch(`http://localhost:8080/prescriptions/${id}`, {
      method: "DELETE",
      headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') },
    });
    setPrescriptions(prescriptions.filter((p) => p.id !== id));
  };

  
  const isAppointmentExpired = (date) => new Date(date) < new Date();
  const isPrescriptionExpired = (expirationDate) => new Date(expirationDate) < new Date();

  return (
    <PanelContainer>
      <h1>Admin Panel</h1>

      <h2>Doktori (Odobravanje)</h2>
      <Table>
        <thead>
          <tr>
            <th>Ime</th>
            <th>Email</th>
            <th>Specijalizacija</th>
            <th>Licenca</th>
            <th>Status</th>
            <th>Akcije</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doc) => (
            <tr key={doc.id}>
              <td>{doc.name}</td>
              <td>{doc.email}</td>
              <td>{doc.specialization}</td>
              <td>{doc.license}</td>
              <td>{doc.approved ? "Odobren" : "Na čekanju"}</td>
              <td>
                {!doc.approved && (
                  <Button onClick={() => handleApprove(doc.id)}>Odobri</Button>
                )}
                <Button onClick={() => handleDeleteDoctor(doc.id)}>Obriši</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <h2>Zakazani pregledi</h2>
      <Table>
        <thead>
          <tr>
            <th>Pacijent</th>
            <th>Doktor</th>
            <th>Datum i vreme</th>
            <th>Status</th>
            <th>Akcije</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((app) => (
            <tr key={app.id}>
              <td>{app.patient?.name || "Nepoznato"}</td>
              <td>{app.doctor?.name || "Nepoznato"}</td>
              <td>{new Date(app.date).toLocaleString()}</td>
              <td>{app.status}</td>
              <td>
                {isAppointmentExpired(app.date) && (
                  <Button onClick={() => handleDeleteAppointment(app.id)}>Obriši isteklo</Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <h2>Recepti</h2>
      <Table>
        <thead>
          <tr>
            <th>Pacijent</th>
            <th>Lek</th>
            <th>Doza</th>
            <th>Status</th>
            <th>Ističe</th>
            <th>Akcije</th>
          </tr>
        </thead>
        <tbody>
          {prescriptions.map((pres) => (
            <tr key={pres.id}>
              <td>{pres.patient?.name || "Nepoznato"}</td>
              <td>{pres.medication}</td>
              <td>{pres.dosage}</td>
              <td>{pres.status}</td>
              <td>{pres.expirationDate}</td>
              <td>
                {isPrescriptionExpired(pres.expirationDate) && (
                  <Button onClick={() => handleDeletePrescription(pres.id)}>Obriši isteklo</Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </PanelContainer>
  );
};

export default AdminPanel;