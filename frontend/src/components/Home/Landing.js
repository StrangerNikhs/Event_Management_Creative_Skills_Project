import React from "react";
import "../Home/landingpage.css";
import { Button } from "react-bootstrap";
import { FaPlay } from "react-icons/fa";
import CustomNavbar from "../Navbar/customNavbar";

const LandingPage = () => {
  return (
    <div className="landing-container">
      {/* Navbar */}
      <CustomNavbar />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          {/* Countdown Timer */}
          <div className="countdown">
            <div className="time-box">
              <h2>27</h2>
              <p>Days</p>
            </div>
            <div className="time-box">
              <h2>15</h2>
              <p>Hours</p>
            </div>
            <div className="time-box">
              <h2>56</h2>
              <p>Mins</p>
            </div>
            <div className="time-box">
              <h2>23</h2>
              <p>Secs</p>
            </div>
          </div>

          {/* Event Info */}
          <h1>
            The Biggest <span>BUSINESS</span> STRATEGY IN 2025
          </h1>
          <p className="event-details">
            September 30, 2025 | Symphony IT Park,Pune
          </p>

          {/* Buttons */}
          <div className="buttons">
            <Button variant="light" className="me-3">
              Register
            </Button>
            <Button
              variant="danger"
              style={{ backgroundColor: "#ffcc00", border: "none",color:"black" }}
            >
              Get Invite
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        {/* <div className="hero-image">
          <img
            src="https://via.placeholder.com/400x400"
            alt="Speaker"
            className="speaker-img"
          />
          <div className="play-button">
            <FaPlay size={24} />
          </div>
        </div> */}
      </section>
    </div>
  );
};

export default LandingPage;
