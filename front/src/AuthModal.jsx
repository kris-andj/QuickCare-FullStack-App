import React, { useState } from 'react';
import styled from 'styled-components';
import Register from './Register';
import Login from './Login';

const ModalContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  width: 400px;
  text-align: center;
`;

const CloseButton = styled.button`
  background-color: #d5006d;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 10px;
  cursor: pointer;
  margin-top: 10px;

  &:hover {
    background-color: #a4004f;
  }
`;

const AuthModal = ({ onClose, userExists }) => {
  const [isRegister, setIsRegister] = useState(!userExists); 

  return (
    <ModalContainer>
      <ModalContent>
        {isRegister ? <Register /> : <Login />}
        <CloseButton onClick={onClose}>Zatvori</CloseButton>
        <p>
          {isRegister ? "Već imate nalog? " : "Nemate nalog? "}
          <button onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? "Prijavite se" : "Registrujte se"}
          </button>
        </p>
      </ModalContent>
    </ModalContainer>
  );
};

export default AuthModal;