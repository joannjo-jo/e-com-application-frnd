import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
import { FiUser, FiHeart, FiShoppingCart } from "react-icons/fi";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

  
function EcomNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("Id");
    navigate("/");
    };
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
            <Link to="/profile" title="Profile" className="uhive-icon-link">
              <FiUser />
            </Link>
            <Link to="/wishlist" title="Wishlist" className="uhive-icon-link">
              <FiHeart />
            </Link>
            <Link to="/cart" title="Cart" className="uhive-icon-link">
              <FiShoppingCart />
            </Link>
            <Button
              className="nav-outline-btn" variant="outline-btn"
              onClick={handleLogout}
            >
              Logout
            </Button>
          
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default EcomNavbar;
/*
import React from "react";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import { FiUser, FiHeart, FiShoppingCart } from "react-icons/fi";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";

import "./Navbar.css";

function EcomNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("Id");
    navigate("/");
  };

  return (
    <Navbar expand="lg" className="uhive-navbar" sticky="top">
      <Container>
        <Navbar.Brand href="/home" className="uhive-navbar-brand">
          UHIVE
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="uhive-toggle" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <div className="uhive-navbar-icons">
            <FiUser title="Profile" className="uhive-icon-link" />
            <FiHeart title="Wishlist" className="uhive-icon-link" />
            <FiShoppingCart title="Cart" className="uhive-icon-link" />

            <Button
              className="nav-outline-btn" variant="outline-btn"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default EcomNavbar;

*/