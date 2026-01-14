import React from "react";
import { Link } from "react-router-dom";
import "./ServicesPage.css";

function ServicesPage() {
  return (
    <main className="services-page">
      <section className="services-card">
        <div className="left-box">
          <h1 className="title">Services</h1>
          <p className="subtitle">
            Parking made simple. From one-time stays to daily routines, Parka PH
            keeps your car safe, your time saved, and your mind chill.
          </p>

          <div className="section">
            <h2 className="section-title">What we offer</h2>

            <div className="services-grid">
              <article className="service-item">
                <img src="/pr.png" alt="Parka PH Logo" className="service-logo" />
                <h3 className="service-name">Parking Reservation</h3>
                <p className="service-text">
                  Reserve ahead to skip the stress and circling.
                </p>
                <ul className="service-list">
                  <li>Hourly and daily booking</li>
                  <li>Live availability</li>
                  <li>Cashless experience</li>
                </ul>
              </article>

              <article className="service-item">
                <img src="/ms.png" alt="Parka PH Logo" className="service-logo" />
                <h3 className="service-name">Monthly Subscription</h3>
                <p className="service-text">
                  For regulars who want a steady spot every day.
                </p>
                <ul className="service-list">
                  <li>Assigned slot</li>
                  <li>Priority access</li>
                  <li>Fixed monthly rate</li>
                </ul>
              </article>

              <article className="service-item">
                <img src="/te.png" alt="Parka PH Logo" className="service-logo" />
                <h3 className="service-name">Tow and Emergency Help</h3>
                <p className="service-text">
                  Support when car trouble hits unexpectedly.
                </p>
                <ul className="service-list">
                  <li>Battery jumpstart</li>
                  <li>Flat tire and fuel assist</li>
                  <li>Tow coordination</li>
                </ul>
              </article>

              <article className="service-item">
                <img src="/sc.png" alt="Parka PH Logo" className="service-logo" />
                <h3 className="service-name">Security and CCTV</h3>
                <p className="service-text">
                  Extra peace of mind while you go about your day.
                </p>
                <ul className="service-list">
                  <li>CCTV coverage</li>
                  <li>Staffed security</li>
                  <li>Incident support</li>
                </ul>
              </article>

              <article className="service-item">
                <img src="/ec.png" alt="Parka PH Logo" className="service-logo" />
                <h3 className="service-name">EV and Hybrid Charging</h3>
                <p className="service-text">
                  Charge your car while it’s parked.
                </p>
                <ul className="service-list">
                  <li>Hybrid charging bays</li>
                  <li>Full EV charging</li>
                  <li>Simple add-on fee</li>
                </ul>
              </article>

              <article className="service-item">
                <img src="/cw.png" alt="Parka PH Logo" className="service-logo" />
                <h3 className="service-name">Car Wash</h3>
                <p className="service-text">
                  Leave with a clean car every visit.
                </p>
                <ul className="service-list">
                  <li>Exterior wash</li>
                  <li>Interior and exterior</li>
                  <li>While-you-park service</li>
                </ul>
              </article>

            </div>
          </div>

          <div className="button-row">
            <Link to="/dashboard/slots" className="button-main">
              Book a slot
            </Link>
            <Link to="/dashboard" className="button-secondary">
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ServicesPage;
