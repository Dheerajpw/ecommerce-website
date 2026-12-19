
import { Navbar, Nav, Container, Button, Badge } from "react-bootstrap";
import { NavLink, useHistory } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/useAuth";

function Header({ onCartClick, onStoreClick, isCartOpen }) {
  const { cartQuantity } = useCart();
  const { isLoggedIn, logout } = useAuth();
  const history = useHistory();

  const handleLogout = () => {
    logout();
    history.push("/login");
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          E-COMMERCE
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <Nav.Link as={NavLink} to="/">
              HOME
            </Nav.Link>

            <Nav.Link as={NavLink} to="/store" onClick={onStoreClick}>
              STORE
            </Nav.Link>

            <Nav.Link as={NavLink} to="/about.html">
              ABOUT
            </Nav.Link>

            <Nav.Link as={NavLink} to="/contactus">
              CONTACT US
            </Nav.Link>

            <Nav.Link as={NavLink} to="/films">
              FILMS
            </Nav.Link>

            {!isLoggedIn ? (
              <>
                <Nav.Link as={NavLink} to="/signup">
                  SIGN UP
                </Nav.Link>

                <Nav.Link as={NavLink} to="/login">
                  LOGIN
                </Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/profile">
                  PROFILE
                </Nav.Link>

                <Nav.Link onClick={handleLogout}>
                  LOGOUT
                </Nav.Link>
              </>
            )}
          </Nav>

          <Button variant="outline-light" onClick={onCartClick}>
            {isCartOpen ? "Back to Store" : "Cart"}{" "}
            <Badge bg="danger">{cartQuantity}</Badge>
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
