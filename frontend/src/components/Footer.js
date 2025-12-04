// frontend/src/components/Footer.js
import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-light p-3 mt-auto border-top">
      <Container className="text-center">
        <p className="mb-0">© {new Date().getFullYear()} Achados e Perdidos Unoeste - Desenvolvido para a disciplina de ...</p>
      </Container>
    </footer>
  );
};

export default Footer;