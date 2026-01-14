import React from "react";
import { Link } from "react-router-dom";
import "./RatesPage.css";
import logo from "../assets/mps.png";

function RatesPage() {
  return (
    <main className="rates-page">
      <section className="rates-card">
        <div className="left-box">
          <h1 className="title">Parking Rates</h1>
          <p className="subtitle">
            Transparent, real-time pricing so you always know how much you’ll pay before you park, ka-Parka.
          </p>

          <div className="section">
            <h2 className="section-title">Hourly rates</h2>
            <ul className="list">
              <li className="row">
                <span className="label">Regular rate</span>
                <span className="value">₱20 / hour</span>
              </li>
              <li className="row">
                <span className="label">Rush hour rate</span>
                <span className="value">₱50 / hour</span>
              </li>
              <li className="note">
                Rush hours: 6:00–8:00 AM and 11:00 AM–1:00 PM
              </li>
            </ul>
          </div>

          <div className="section two-column">
            <div>
              <h2 className="section-title">Vehicle type fee</h2>
              <ul className="list">
                <li className="row">
                  <span className="label">Hybrid</span>
                  <span className="value">+₱200</span>
                </li>
                <li className="row">
                  <span className="label">Non-hybrid</span>
                  <span className="value">₱0</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="section-title">Weather add-on</h2>
              <ul className="list">
                <li className="row">
                  <span className="label">Heavy rain</span>
                  <span className="value">+₱100</span>
                </li>
                <li className="row">
                  <span className="label">Not heavy rain</span>
                  <span className="value">₱0</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="button-row">
            <Link to="/dashboard/slots" className="button-main">
              Book a slot
            </Link>
            <Link to="/" className="button-secondary">
              Back to home
            </Link>
          </div>
        </div>

        <aside className="right-box">
          <img src={logo} alt="Monthly parking subscription" className="logo" />

          <div className="side-title">Monthly parking subscription</div>

          <div className="side-price-row">
            <span className="side-price-amount">₱25,000</span>
            <span className="side-price-unit">/ month</span>
          </div>

          <p className="side-text">
            Ideal for people na may routine, nagwo-work around the area, and need a sure slot para hindi late sa life.
            Kahit anong kotse, kahit anong weather — game.
          </p>

          <div className="side-list">
            <p>May own slot ka, like legit.</p>
            <p>Skip the rush hour chaos.</p>
            <p>Scan, park, done.</p>
          </div>

          <p className="side-note">
            Interested? Just subscribe. We’ll take care of the rest.
          </p>
        </aside>
      </section>
    </main>
  );
}

export default RatesPage;
