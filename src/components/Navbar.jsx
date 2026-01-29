import { Navbar, Container, Nav } from "react-bootstrap";

function NavbarVixo() {
  return (
    <Navbar expand="lg" variant="dark" bg="black" fixed="top">
      <Container>
        <Navbar.Brand href="#">VIXO</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link href="#services">Services</Nav.Link>
          <Nav.Link href="#portfolio">Portfolio</Nav.Link>
          <Nav.Link href="#contact">Contact</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default NavbarVixo;
