// frontend/src/components/Header.js
import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap'; // Para usar Nav.Link com react-router-dom

const Header = () => {
  return (
    <Navbar bg="primary" variant="dark" expand="lg">
      <Container>
        {/* Título/Logo que leva para a Vitrine (página inicial) */}
        <LinkContainer to="/">
          <Navbar.Brand>Achados e Perdidos Unoeste 🔎</Navbar.Brand>
        </LinkContainer>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {/* Link para a Vitrine (Página Inicial) */}
            <LinkContainer to="/">
              <Nav.Link>Vitrine</Nav.Link>
            </LinkContainer>
            
            {/* Opção "Registrar um objeto encontrado" */}
            <LinkContainer to="/cadastrar">
              <Nav.Link>Registrar Achado ✨</Nav.Link>
            </LinkContainer>

            {/* Opção "O objeto é meu" - Gerenciamento */}
            <LinkContainer to="/gerenciar">
              <Nav.Link>O objeto é meu 🔑</Nav.Link>
            </LinkContainer>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;