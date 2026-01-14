import React from "react";
import { Link } from "react-router-dom";
import "./CancellationPage.css";
import logo from "../assets/ctc.png";

function CancellationPage() {
  return (
    <main className="cancel-page">
      <section className="cancel-card">
        <div className="cancel-inner">
          <header className="cancel-header">
            <div className="cancel-header-text">
              <h1 className="cancel-title">Cancellation Terms &amp; Conditions</h1>
              <p className="cancel-subtitle">
                Check these terms muna before you cancel your booking or sub, ka-Parka.
              </p>
            </div>
          </header>

          <div className="cancel-grid">
            <div className="cancel-left">
              <div className="cancel-section">
                <h3 className="cancel-section-title">1. Non-Refundable Bookings</h3>
                <p className="cancel-text">
                  Bookings are non-refundable, ka-Parka, swear. Once you confirm your slot,
                  it’s final — parang gym membership: all in or nothing.
                </p>
              </div>

              <div className="cancel-section">
                <h3 className="cancel-section-title">2. Changes &amp; Re-Scheduling</h3>
                <p className="cancel-text">
                  Change and rescheduling requests must be made before your reserved time
                  starts, ka-Parka, and are subject to availability. Once approved,
                  final na ’yan.
                </p>
              </div>

              <div className="cancel-section">
                <h3 className="cancel-section-title">
                  3. Monthly Subscription Cancellation
                </h3>
                <p className="cancel-text">
                  Monthly subs are non-refundable, ka-Parka. If you cancel early, it still
                  runs until the expiry date. Walang prorate, walang credits — enjoy mo ’yan
                  ’til the end.
                </p>
              </div>

              <div className="cancel-two-column">
                <div className="cancel-section small">
                  <h3 className="cancel-section-title">4. No-Show Policy</h3>
                  <p className="cancel-text">
                    If a ka-Parka does not use their booking within the scheduled time,
                    it will be considered a no-show and will be forfeited without refund
                    or credit.
                  </p>
                </div>

                <div className="cancel-section small">
                  <h3 className="cancel-section-title">
                    5. Overstay &amp; Additional Fees
                  </h3>
                  <p className="cancel-text">
                    A 10-minute grace period is given to exit after your reserved time,
                    ka-Parka. Exiting beyond this will incur an overstay fee of
                    <span className="highlight"> ₱1,000</span>, payable immediately.
                  </p>
                </div>
              </div>

              <div className="cancel-section">
                <h3 className="cancel-section-title">6. Car Damage &amp; Liability</h3>
                <p className="cancel-text">
                  The facility is not liable for loss or damage to vehicles or personal
                  belongings left inside, ka-Parka. Please secure your own vehicle. Any
                  damage caused to property or other vehicles may incur repair charges.
                </p>
              </div>
            </div>

            <aside className="cancel-right">
              <div className="cancel-logo-wrap">
                <img src={logo} alt="Parka PH" className="cancel-logo" />
              </div>

              <h2 className="cancel-right-title">Before you cancel</h2>
              <p className="cancel-right-text">
                Most cancellations are non-refundable, ka-Parka, and may affect your access
                to future bookings. Make sure you’re good with the terms before you proceed.
              </p>

              <div className="cancel-divider" />

              <h3 className="cancel-right-subtitle">Need help with a case, ka-Parka?</h3>
              <p className="cancel-right-text">
                For disputes, emergencies, or special concerns, contact our admin team,
                ka-Parka. We’ll review your case and get back to you.
              </p>

              <div className="cancel-contact">
                <p className="contact-label">Admin contact</p>
                <p className="contact-detail">admin@parka.ph</p>
                <p className="contact-detail">+63 999 888 7777</p>
                <p className="contact-hours">Mon–Sat | 9:00 AM – 6:00 PM</p>
              </div>
            </aside>
          </div>

          <footer className="cancel-footer">
            <div className="cancel-actions">
              <Link to="/" className="button-secondary">
                Back to home
              </Link>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}

export default CancellationPage;
