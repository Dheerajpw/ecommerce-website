
import { Navbar, Nav, Container, Button } from "react-bootstrap";

function Header({ onCartClick, isCartOpen }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="/">
          E-COMMERCE
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <Nav.Link href="/">HOME</Nav.Link>
            <Nav.Link href="/">STORE</Nav.Link>
            <Nav.Link href="/">ABOUT</Nav.Link>
          </Nav>

          <Button
            variant="outline-light"
            onClick={onCartClick}
          >
            {isCartOpen ? "Back to Store" : "Cart"}
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
