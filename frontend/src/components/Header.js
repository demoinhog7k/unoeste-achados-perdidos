import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        {/* Link da logo aponta para a home */}
        <Navbar.Brand as={Link} to="/">Unoeste Achados</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {/* Links de navegação usando as={Link} para não recarregar a página */}
            <Nav.Link as={Link} to="/">Vitrine</Nav.Link>
            <Nav.Link as={Link} to="/cadastro">Registrar Objeto</Nav.Link>
            <Nav.Link as={Link} to="/gerenciamento">O objeto é meu</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;