import React, { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth.hooks";
import "../EventData/event.data.css";
import { useNavigate } from "react-router-dom";
import CustomNavbar from "../Navbar/customNavbar";

const EventDisplay = () => {
  const { getEventData, updateEventData } = useAuth();
  const [fetchEvent, setFetchEvent] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEventsData = async () => {
      try {
        const response = await getEventData();
        // console.log("checked data ", response);
        if (response?.data?.data && Array.isArray(response.data.data)) {
          setFetchEvent(response.data.data);
        } else {
          console.error("Unexpected data format:", response);
          setFetchEvent([]); // fallback empty array
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchEventsData();
  }, []);

  const handleEventForm = () => {
    navigate("/addevent");
  };

  const handleBookSeat = async (index, eventId) => {
    try {
      const selectedEvent = fetchEvent[index];
      if (selectedEvent?.availableSeat === 0) return;

      const response = await updateEventData(eventId, {
        availableSeat: selectedEvent.availableSeat - 1,
      });

      if (response?.data?.statusCode === 200) {
        setFetchEvent((prevEvents) =>
          prevEvents.map((event, i) =>
            i === index
              ? { ...event, availableSeat: event.availableSeat - 1 }
              : event
          )
        );
      } else {
        console.error("Failed to update seats:", response);
      }
    } catch (error) {
      console.error("Booking error:", error);
    }
  };

  return (
    <>
      <div className="event-data-background">
        <CustomNavbar />
        <div className="container mt-4 events-container">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="d-flex align-items-center">
              <button
                className="btn btn-link p-0 me-3"
                onClick={() => navigate(-1)}
                style={{
                  fontSize: "1.5rem",
                  textDecoration: "none",
                  color: "#fff",
                }}
              >
                ←
              </button>
              <h2 className="event-title m-0">EVENT TABLE DATA</h2>
            </div>
            <button className="btn btn-warning" onClick={handleEventForm}>
              + Add Event
            </button>
          </div>

          {fetchEvent.length > 0 ? (
            <div className="table-responsive table-wrapper">
              <table className="custom-table">
                <thead className="custom-thead">
                  <tr>
                    <th>Sr.No</th>
                    <th>Event Name</th>
                    <th>Location</th>
                    <th>Available Seats</th>
                    <th>Date</th>
                    <th>Book Seat</th>
                  </tr>
                </thead>
                <tbody>
                  {fetchEvent.map((event, index) => (
                    <tr
                      key={index}
                      className={`fade-in-row ${
                        event.availableSeat === 0 ? "row-full" : ""
                      }`}
                      style={{ animationDelay: `${index * 0.2}s` }}
                    >
                      <td>{index + 1}</td>
                      <td>{event.eventName}</td>
                      <td>{event.location}</td>
                      <td>
                        <span
                          className={`${
                            event.availableSeat > 0
                              ? "text-success"
                              : "text-danger"
                          }`}
                        >
                          {event.availableSeat > 0
                            ? event.availableSeat
                            : "Full"}
                        </span>
                      </td>
                      <td>{new Date(event.date).toLocaleDateString()}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => handleBookSeat(index, event._id)}
                          disabled={event.availableSeat === 0}
                        >
                          {event.availableSeat > 0 ? "Book" : "Full"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-center text-muted fs-5">No events found.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default EventDisplay;
