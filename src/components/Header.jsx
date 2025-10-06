import React from 'react';
import { Container, Nav, Navbar, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { userLogout } from '../redux/loginSlice';
import "./Header.css";

function Header() {
  const { isAuthenticate } = useSelector((state) => state.users);
  const dispatch = useDispatch();

  const handleLogOut = () => {
    dispatch(userLogout());
  }

  return (
    <Navbar expand="lg" className="hdr-navbar" variant="dark" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="hdr-logo">
          CineScope
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto hdr-nav-links">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/add-movie">Add Movie</Nav.Link>
            {/* <Nav.Link as={Link} to="/list">List Movie</Nav.Link>
            <Nav.Link as={Link} to="/usermovies">User Movie</Nav.Link> */}
          </Nav>
          <Nav className="ms-auto hdr-nav-auth">
            <Button
              as={Link}
              to="/login"
              variant={isAuthenticate ? "outline-danger" : "outline-light"}
              onClick={isAuthenticate ? handleLogOut : null}
              className="hdr-btn"
            >
              {isAuthenticate ? 'Logout' : 'Login'}
            </Button>
            <Button
              as={Link}
              to="/admin"
              variant="outline-warning"
              className="hdr-btn ms-2"
            >
              Dashboard
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header;
