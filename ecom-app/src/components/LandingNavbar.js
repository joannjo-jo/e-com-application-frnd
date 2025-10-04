import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
import { FiUser, FiHeart, FiShoppingCart } from "react-icons/fi";
import Button from "react-bootstrap/Button";

import "./Navbar.css";

function LandingNavbar() {
  return (
    <Navbar expand="lg" className="uhive-navbar" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="uhive-navbar-brand">
          UHIVE
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          className="uhive-toggle"
        />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <div className="uhive-navbar-icons">
            
            <Link to="/login" title="login" className="uhive-icon-link">
              <Button className="nav-outline-btn" variant="outline-btn">
                Log in
              </Button>
            </Link>
            <Link to="/signup" title="login" className="uhive-icon-link">
              <Button className="nav-outline-btn" variant="outline-btn">
                Sign up
              </Button>
            </Link>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default LandingNavbar;
