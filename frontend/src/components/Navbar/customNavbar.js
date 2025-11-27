import { Navbar, Nav, Button, Container } from "react-bootstrap";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import logo from "../../Images/Logo.png";
import { Link } from "react-router-dom";
import "../Navbar/navbar.css";

const CustomNavbar = () => {
  return (
    <Navbar expand="lg" variant="light" className="custom-navbar">
      <Container>
        {/* Brand / Logo */}
        <Navbar.Brand href="/">
          <img
            src={logo}
            width="30"
            height="30"
            className="d-inline-block align-top"
            alt="Event Logo"
          />
        </Navbar.Brand>

        {/* Toggle for mobile view */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse
          id="basic-navbar-nav"
          className="justify-content-between"
        >
          <Nav className="me-auto custom-nav">
            <Nav.Link href="/home">Home</Nav.Link>
            <Nav.Link href="/about">About</Nav.Link>
            <Nav.Link href="/services">Services</Nav.Link>
            <Nav.Link href="/eventdata">Events Data</Nav.Link>
            <Nav.Link href="/addevent">Add Events</Nav.Link>
          </Nav>

          <div className="d-flex align-items-center">
            <Link to="/">
              <Button variant="outline-light" className="me-2">
                Login
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="warning" className="me-3">
                Register
              </Button>
            </Link>

            {/* Social Icons */}
            <a
              href="https://facebook.com"
              className="text-light me-3"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebook size={20} />
            </a>
            <a
              href="https://twitter.com"
              className="text-light me-3"
              target="_blank"
              rel="noreferrer"
            >
              <FaTwitter size={20} />
            </a>
            <a
              href="https://instagram.com"
              className="text-light me-3"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://linkedin.com"
              className="text-light"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;
