import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import img1 from './assets/1.jpg';
import img2 from './assets/2.jpg';
import img3 from './assets/3.png';
import img4 from './assets/4.jpg';
import img5 from './assets/5.avif';
import video1 from './assets/video1.mp4';

const VideoSection = styled.section`
  position: relative;
  width: 100vw;
  min-height: 60vh;
  height: 60vh;
  max-height: 80vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StyledVideo = styled.video`
  position: absolute;
  top: 50%;
  left: 50%;
  min-width: 100vw;
  min-height: 100vh;
  width: 100vw;
  height: 100vh;
  z-index: 1;
  transform: translate(-50%, -50%);
  object-fit: cover;
  filter: brightness(0.7);
`;

const Overlay = styled.div`
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 2;
  color: #fff;
  width: 100vw;
  height: 100%;
  pointer-events: none;
`;

const AppName = styled.h1`
  color: #fff;
  font-size: 3.2rem;
  margin: 0;
  letter-spacing: 2px;
  text-shadow: 0 2px 8px #0008;
  @media (max-width: 600px) {
    font-size: 2rem;
  }
`;

const SubTitle = styled.h2`
  color: #fff;
  font-size: 1.5rem;
  font-weight: 400;
  margin: 18px 0 0 0;
  text-shadow: 0 2px 8px #0008;
  @media (max-width: 600px) {
    font-size: 1.1rem;
  }
`;

const Container = styled.div`
  text-align: center;
  padding: 0 0 20px 0;
`;

const ExamsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
  margin: 30px 0;
  padding: 0 20px;
`;

const ExamCard = styled.div`
  background: rgba(222, 153, 251, 0.59);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(185, 0, 96, 0.08);
  padding: 20px 10px 20px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const ExamImg = styled.img`
  width: 100%;
  height: 120px;
  border-radius: 8px;
  margin-bottom: 10px;
`;

const Button = styled.button`
  background-color: rgba(82, 165, 253, 0.83);
  color: white;
  border: none;
  border-radius: 4px;
  padding: 10px 20px;
  cursor: pointer;
  margin-top: 10px;
  transition: background-color 0.3s;

  &:hover {
    background-color: #0056b3;
  }
`;

const Footer = styled.footer`
  background-color: #d5006d;
  color: white;
  padding: 10px;
  position: relative;
  bottom: 0;
  width: 100vw;
  margin-top: 40px;
`;

const Home = () => {
  return (
    <Container>
      <VideoSection>
        <StyledVideo autoPlay loop muted playsInline>
          <source src={video1} type="video/mp4" />
          Your browser does not support the video tag.
        </StyledVideo>
        <Overlay>
          <AppName>QuickCare</AppName>
          <SubTitle>
            Online platform for scheduling appointments<br />
            and renewing prescriptions
          </SubTitle>
        </Overlay>
      </VideoSection>
      <h2>Examinations</h2>
      <ExamsGrid>
        <ExamCard>
          <ExamImg src={img1} alt="Gastroenterology" />
          <h3>GASTROENTEROLOGY</h3>
          <Link to="/schedule">
            <Button>Book</Button>
          </Link>
        </ExamCard>
        <ExamCard>
          <ExamImg src={img3} alt="Immunology" />
          <h3>IMMUNOLOGY</h3>
          <Link to="/schedule">
            <Button>Book</Button>
          </Link>
        </ExamCard>
        <ExamCard>
          <ExamImg src={img4} alt="Otolaryngology" />
          <h3>OTORHINOLARYNGOLOGY</h3>
          <Link to="/schedule">
            <Button>Book</Button>
          </Link>
        </ExamCard>
        <ExamCard>
          <ExamImg src={img5} alt="General Medicine" />
          <h3>GENERAL MEDICINE</h3>
          <Link to="/schedule">
            <Button>Book</Button>
          </Link>
        </ExamCard>
        <ExamCard>
          <ExamImg src={img2} alt="Cardiology" />
          <h3>CARDIOLOGY</h3>
          <Link to="/schedule">
            <Button>Book</Button>
          </Link>
        </ExamCard>
      </ExamsGrid>
      <Footer>
        <p>© 2025 QuickCare. All rights reserved.</p>
      </Footer>
    </Container>
  );
};

export default Home;