import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import doctorCardImg from './assets/doctors/10.avif'; // for card
import doctorModalImg from './assets/doctors/11.jpg'; // for modal
import img1 from './assets/1.jpg'; // Gastroenterology
import img2 from './assets/2.jpg'; // Cardiology
import img3 from './assets/3.png'; // Immunology
import img4 from './assets/4.jpg'; // Otolaryngology
import img5 from './assets/5.avif'; // General Medicine

const Container = styled.div`
  width: 100vw;
  min-height: 100vh;
  padding: 30px 0 0 0;
  background: #f8f0f6;
  border-radius: 0;
  margin: 0;
  box-sizing: border-box;
  overflow-x: hidden;
`;

const Section = styled.section`
  margin-bottom: 32px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
`;

const BranchCard = styled.div`
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 123, 255, 0.08);
  padding: 20px;
  text-align: center;
`;

const BranchImg = styled.img`
  width: 100%;
  height: 120px;
  border-radius: 8px;
  margin-bottom: 10px;
  object-fit: cover;
`;

const DoctorsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 24px;
`;

const DoctorCard = styled.div`
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(213, 0, 109, 0.08);
  padding: 16px;
  text-align: center;
  cursor: pointer;
  transition: box-shadow 0.2s;
  &:hover {
    box-shadow: 0 4px 16px rgba(213, 0, 109, 0.18);
  }
`;

const Footer = styled.footer`
  background-color: #d5006d;
  color: white;
  padding: 20px 10px 10px 10px;
  border-radius: 0 0 10px 10px;
  margin-top: 40px;
  text-align: center;
`;

const FooterLinks = styled.div`
  margin-bottom: 10px;
  a {
    color: #fff;
    margin: 0 15px;
    text-decoration: underline;
    font-weight: 500;
    &:hover {
      color: #ffeef8;
    }
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: #fff;
  border-radius: 10px;
  padding: 32px 24px;
  max-width: 350px;
  text-align: center;
  position: relative;
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 10px; right: 10px;
  background: #d5006d;
  color: #fff;
  border: none;
  border-radius: 50%;
  width: 28px; height: 28px;
  font-size: 1.2rem;
  cursor: pointer;
`;

const About = () => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      const res = await fetch('http://localhost:8080/users?role=DOCTOR',
        {headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }
      });
      const data = await res.json();
      setDoctors(data);
    };
    fetchDoctors();
  }, []);

  const branches = [
    {
      name: "Gastroenterology",
      description: "Specialist examinations of the digestive tract, gastroscopy, consultations, and therapy.",
      img: img1
    },
    {
      name: "Immunology",
      description: "Diagnostics and treatment of immune disorders, allergies, and autoimmune diseases.",
      img: img3
    },
    {
      name: "Otorhinolaryngology",
      description: "Ear, nose, and throat examinations, audiometry, endoscopy, and therapy.",
      img: img4
    },
    {
      name: "General Medicine",
      description: "General practitioner check-ups, counseling, prescription issuing, and basic diagnostics.",
      img: img5
    },
    {
      name: "Cardiology",
      description: "Heart examinations, ECG, heart ultrasound, Holter monitoring, and therapy.",
      img: img2
    }
  ];

  const getBio = (doctor) => {
    switch (doctor.specialization) {
      case "Gastroenterology":
        return "A gastroenterology specialist with 15 years of experience in diagnosing and treating digestive tract diseases.";
      case "Immunology":
        return "Experienced immunologist, focused on allergies and autoimmune diseases, member of several international associations.";
      case "Otolaryngology":
        return "ENT specialist, expert in ear, nose, and throat diseases, with rich clinical experience.";
      case "General Medicine":
        return "General practitioner dedicated to preventive medicine and care for patients of all ages.";
      case "Cardiology":
        return "Cardiologist with many years of practice in diagnosing and treating heart diseases.";
      case "Pediatrics":
        return "Pediatrician specialized in child health care.";
      case "Endocrinology":
        return "Endocrinologist, expert in glandular diseases.";
      default:
        return "Experienced doctor, valued member of our team.";
    }
  };

  const clinics = [
    { name: "Health Plus Clinic", address: "12 Freedom Blvd, Belgrade" },
    { name: "Viva Medica Clinic", address: "45 King Peter St, Novi Sad" },
    { name: "Medikus Clinic", address: "8 Nikola Tesla St, Niš" },
  ];

  return (
    <Container>
      <Section>
        <h1>Medical Branches</h1>
        <Grid>
          {branches.map((b, idx) => (
            <BranchCard key={idx}>
              <BranchImg src={b.img} alt={b.name} />
              <h3>{b.name}</h3>
              <p>{b.description}</p>
            </BranchCard>
          ))}
        </Grid>
      </Section>

      <Section>
        <h2>Our Doctors</h2>
        <DoctorsGrid>
          {doctors.map((doc) => (
            <DoctorCard key={doc.id} onClick={() => setSelectedDoctor(doc)}>
              <img
                src={doctorCardImg}
                alt={doc.name}
                style={{
                  width: '100%',
                  height: '120px',
                  borderRadius: '8px',
                  marginBottom: '10px',
                  objectFit: 'cover'
                }}
              />
              <h4>{doc.name}</h4>
              <p style={{ color: '#d5006d', fontWeight: 500 }}>{doc.specialization || "General Medicine"}</p>
            </DoctorCard>
          ))}
        </DoctorsGrid>
      </Section>

      {/* Modal for doctor details */}
      {selectedDoctor && (
        <ModalOverlay onClick={() => setSelectedDoctor(null)}>
          <ModalContent onClick={e => e.stopPropagation()}>
            <CloseBtn onClick={() => setSelectedDoctor(null)}>&times;</CloseBtn>
            <img
              src={doctorModalImg}
              alt={selectedDoctor.name}
              style={{
                width: 110,
                height: 110,
                borderRadius: '50%',
                objectFit: 'cover',
                marginBottom: 10,
                border: '2px solid #d5006d'
              }}
            />
            <h3>{selectedDoctor.name}</h3>
            <p><b>Specialization:</b> {selectedDoctor.specialization || "General Medicine"}</p>
            <p>{getBio(selectedDoctor)}</p>
          </ModalContent>
        </ModalOverlay>
      )}

      <Footer>
        <FooterLinks>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
          <a href="#locations">Locations</a>
        </FooterLinks>
        <div id="about">
          <b>About Us:</b> QuickCare is a modern online platform for scheduling medical appointments and renewing prescriptions.
        </div>
        <div id="contact" style={{ marginTop: 8 }}>
          <b>Contact:</b> +381 11 123 4567 | info@quickcare.rs
        </div>
        <div id="locations" style={{ marginTop: 8 }}>
          <b>Our Clinics:</b>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {clinics.map((c, idx) => (
              <li key={idx}>{c.name} – {c.address}</li>
            ))}
          </ul>
        </div>
        <div style={{ marginTop: 10 }}>© 2025 QuickCare. All rights reserved.</div>
      </Footer>
    </Container>
  );
};

export default About;