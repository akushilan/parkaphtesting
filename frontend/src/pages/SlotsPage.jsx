import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./SlotsPage.css";
import logop from "../assets/parka-p.png";

const SLOTS = ["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9", "P10"];

function SlotsPage() {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const navigate = useNavigate();

  function handleContinue() {
    if (!selectedSlot) {
      return;
    }

    navigate("/dashboard/book", {
      state: {
        slot: selectedSlot,
      },
    });
  }

  return (
    <main className="slots-page">
      <section className="slots-card">
        <div className="slots-inner">
          <header className="slots-header">
            <div className="slots-logo-circle">
              <img src={logop} alt="Parka PH logo" />
            </div>
            <div className="slots-header-text">
              <h1 className="slots-title">Ka-Parka, where do you want to park?</h1>
              <p className="slots-subtitle">
                Pick a slot to continue your booking. Hourly, monthly, or anytime in between.
              </p>
            </div>
          </header>

          <div className="slots-chip">Choose a slot</div>

          <div className="slots-grid">
            {SLOTS.map((slot, index) => {
              const isSelected = selectedSlot === slot;
              const isMonthly = index >= 8;

              return (
                <button
                  key={slot}
                  type="button"
                  className={
                    "slot-card" +
                    (isSelected ? " slot-card--selected" : "") +
                    (isMonthly ? " slot-card--monthly" : "")
                  }
                  onClick={() => setSelectedSlot(slot)}
                >
                  <span className="slot-code">{slot}</span>
                  <span className={"slot-label" + (isMonthly ? " slot-label--monthly" : "")}>
                    {isMonthly ? "Monthly Slot" : "Standard Slot"}
                  </span>
                </button>
              );
            })}
          </div>

          <footer className="slots-footer">
            <div className="slots-selection">
              {selectedSlot ? (
                <p>
                  Selected:
                  <span className="selection-pill">{selectedSlot}</span>
                </p>
              ) : (
                <p>Select a slot to continue.</p>
              )}
            </div>

            <div className="slots-actions">
              <button
                className="button-main"
                disabled={!selectedSlot}
                onClick={handleContinue}
              >
                Continue
              </button>

              <Link to="/">
                <button className="button-secondary">Back to home</button>
              </Link>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}

export default SlotsPage;
