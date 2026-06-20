import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const maxSeats = 50;

  const [registered, setRegistered] = useState(12);
  const [showSummary, setShowSummary] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [daysLeft, setDaysLeft] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    event: "",
  });

  const [registrationId, setRegistrationId] = useState("");

  useEffect(() => {
    const eventDate = new Date("2026-12-31");

    const timer = setInterval(() => {
      const now = new Date();

      const difference =
        eventDate.getTime() - now.getTime();

      const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
      );

      setDaysLeft(days);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (registered >= maxSeats) {
      alert("Registration Closed. Seats Full!");
      return;
    }

    setRegistrationId(
      "EVT" + Math.floor(100000 + Math.random() * 900000)
    );

    setShowSummary(true);
  };

  const confirmRegistration = () => {
    setRegistered((prev) => prev + 1);
    setShowSummary(false);
    setShowSuccess(true);
  };

  const progress =
    (Object.values(formData).filter(
      (value) => value !== ""
    ).length /
      5) *
    100;

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <header className="hero">
        <h1>🎉 TechFest 2026</h1>
        <p>Smart Event Registration Portal</p>

        <h3>📅 31 December 2026</h3>

        <div className="countdown">
          ⏳ {daysLeft} Days Left
        </div>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      <div className="dashboard">
        <div className="card">
          <h3>Total Seats</h3>
          <h2>{maxSeats}</h2>
        </div>

        <div className="card">
          <h3>Seats Left</h3>
          <h2>{maxSeats - registered}</h2>
        </div>

        <div className="card">
          <h3>Status</h3>
          <h2>
            {registered >= maxSeats ? "Closed" : "Open"}
          </h2>
        </div>
      </div>

      <div className="events">
        <div className="event-card">
          💻
          <h3>Web Development</h3>
        </div>

        <div className="event-card">
          🤖
          <h3>AI Workshop</h3>
        </div>

        <div className="event-card">
          🏆
          <h3>Hackathon</h3>
        </div>
      </div>

      {!showSummary && !showSuccess && (
        <div className="form-container">
          <h2>Event Registration Form</h2>

          <div className="fee-box">
            Registration Fee : ₹100
          </div>

          <div className="progress">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="college"
              placeholder="College Name"
              onChange={handleChange}
              required
            />

            <select
              name="event"
              onChange={handleChange}
              required
            >
              <option value="">Select Event</option>
              <option>Web Development Workshop</option>
              <option>AI & Machine Learning</option>
              <option>Hackathon</option>
              <option>Poster Presentation</option>
              <option>Project Expo</option>
            </select>

            <button type="submit">
              Register Now
            </button>
          </form>
        </div>
      )}

      {showSummary && (
        <div className="summary">
          <h2>🎫 Registration Summary</h2>

          <p><strong>ID:</strong> {registrationId}</p>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Phone:</strong> {formData.phone}</p>
          <p><strong>College:</strong> {formData.college}</p>
          <p><strong>Event:</strong> {formData.event}</p>
          <p><strong>Fee:</strong> ₹100</p>

          <button onClick={confirmRegistration}>
            Confirm Registration
          </button>
        </div>
      )}

      {showSuccess && (
        <div className="success">
          <h1>✅ Registration Successful</h1>

          <p>Your registration has been confirmed.</p>

          <h3>{registrationId}</h3>

          <p>
            Event Ticket Generated Successfully
          </p>

          <button onClick={() => window.print()}>
            Print Ticket
          </button>
        </div>
      )}

      <footer>
        Smart Event Registration Portal
        <br />
        Developed By Shamshad Begum
        <br />
        BCA Mini Project 2026
      </footer>
    </div>
  );
}

export default App;