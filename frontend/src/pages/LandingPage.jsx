import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";
import logo from "../assets/parka-ph-logo.png";
import Weather from "../components/Weather";

function LandingPage() {
  return (
    <main className="home-page">
      <section className="home-card">
        <div className="home-inner">
          <nav className="home-nav">
            <div className="home-nav-left">
              <div className="home-logo-circle">
                <img src={logo} alt="Parka PH logo" className="home-logo" />
              </div>
              <span className="home-brand">Parka PH</span>
            </div>

            <div className="home-nav-right">
              <Link to="/dashboard/slots" className="home-link">
                Book
              </Link>
              <Link to="/dashboard/cancellation" className="home-link">
                Cancellation
              </Link>
              <Link to="/dashboard/rates" className="home-link">
                Rates
              </Link>
              <Link to="/dashboard/services" className="home-link">
                Services
              </Link>
              <Link to="/dashboard/mybookings" className="home-link">
                My Bookings
              </Link>
              <Link to="/logout" className="home-link home-link-accent">
                Logout
              </Link>
            </div>
          </nav>

          <div className="home-left">
            <h1 className="home-title">
              Mag-paPARKA ba? Wag na umikot, mag-book na.
            </h1>
            <p className="home-subtitle">
              Book ahead para less stress. Real-time slots, kasi life is already
              complicated. Para sa drivers at admins na pagod na.
            </p>

            <div className="home-button-row">
              <Link to="/dashboard/slots" className="button-main">
                Book a slot
              </Link>
              <Link to="/dashboard/rates" className="button-secondary">
                View rates
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="home-weather">
        <Weather city="Makati" refreshInterval={60000} />
      </div>
    </main>
  );
}

export default LandingPage;
