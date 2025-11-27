import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth.hooks";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaChair,
  FaRegClipboard,
} from "react-icons/fa";
import "../EventList/event.list.css";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CustomNavbar from "../Navbar/customNavbar";

const EventList = () => {
  const { addEventData } = useAuth();
  const navigate = useNavigate();
  const [eventData, setEventData] = useState({
    eventName: "",
    location: "",
    availableSeat: "",
    date: "",
  });

  // console.log(eventData);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const fullEventData = { ...eventData };
      const response = await addEventData(fullEventData);

      if (response?.status === 200 || response?.status === 201) {
        // navigate("/eventdata");

        setEventData({
          eventName: "",
          location: "",
          availableSeat: "",
          date: "",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEventData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <div>
        <CustomNavbar /> 
        <div className="event-container">
          <div className="event-card">
            {/* <button
          className="btn btn-link p-0 me-3"
          onClick={() => navigate(-1)}
          style={{
            fontSize: "1.5rem",
            textDecoration: "none",
            color: "#fff",
          }}
        >
          ←
        </button> */}
            <h3 className="form-title">Add New Event</h3>
            <form onSubmit={handleSubmit}>
              {/* Event Name */}
              <div className="input-group">
                <span className="icon">
                  <FaRegClipboard />
                </span>
                <input
                  type="text"
                  name="eventName"
                  value={eventData.eventName}
                  onChange={handleChange}
                  placeholder="Event Name"
                  required
                />
              </div>

              {/* Date */}
              {/* <div className="input-group date-co">
            <span className="icon">
              <FaCalendarAlt />
            </span>
            <input
              type="date"
              name="date"
              value={eventData.date}
              onChange={handleChange}
              required
            />
          </div> */}
              <div className="input-group date-co">
                <span className="icon">
                  <FaCalendarAlt />
                </span>
                <input
                  type="date"
                  name="date"
                  value={eventData.date}
                  onChange={handleChange}
                  placeholder="DD/MM/YYYY"
                  required
                />
              </div>
              {/* Location */}
              <div className="input-group">
                <span className="icon">
                  <FaMapMarkerAlt />
                </span>
                <input
                  type="text"
                  name="location"
                  value={eventData.location}
                  onChange={handleChange}
                  placeholder="Location"
                  required
                />
              </div>

              {/* Available Seats */}
              <div className="input-group">
                <span className="icon">
                  <FaChair />
                </span>
                <input
                  type="number"
                  name="availableSeat"
                  value={eventData.availableSeat}
                  onChange={handleChange}
                  placeholder="Available Seats"
                  required
                />
              </div>

              {/* Submit */}
              <button type="submit" className="btn-submit">
                Add Event
              </button>
            </form>

            <p className="footer-text">
              Want to manage events?{" "}
              <Link to="/eventdata">View All Events</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default EventList;
