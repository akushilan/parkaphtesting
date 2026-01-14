import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./BookingPage.css";
import logo from "../assets/parka-ph-logo.png";
import { API_BASE } from "../api";

const ALL_MONTHS_2026 = [
  "February 2026",
  "March 2026",
  "April 2026",
  "May 2026",
  "June 2026",
  "July 2026",
  "August 2026",
  "September 2026",
  "October 2026",
  "November 2026",
  "December 2026",
];

function getAvailableMonthSet(dates) {
  const set = new Set();

  dates.forEach((dateStr) => {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return;

    const year = d.getFullYear();
    const monthIndex = d.getMonth();

    if (year === 2026 && monthIndex >= 1 && monthIndex <= 11) {
      const label = d.toLocaleString("en-US", {
        month: "long",
        year: "numeric",
      });
      set.add(label);
    }
  });

  return set;
}

function BookingPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const initialSlot = location.state?.slot || null;
  const initialDate = location.state?.date || "";
  const initialTimes = location.state?.times || [];

  const [selectedSlot] = useState(initialSlot);
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [selectedTimes, setSelectedTimes] = useState(initialTimes);

  const [hours, setHours] = useState([]);
  const [loadingHours, setLoadingHours] = useState(false);
  const [hoursError, setHoursError] = useState("");

  const [availableDates, setAvailableDates] = useState([]);
  const [loadingMonthly, setLoadingMonthly] = useState(false);
  const [monthlyError, setMonthlyError] = useState("");

  if (!selectedSlot) {
    return (
      <main className="booking-page">
        <section className="booking-card">
          <div className="booking-inner">
            <header className="booking-header">
              <h1 className="booking-title">No slot selected</h1>
              <p className="booking-subtitle">Please pick a parking slot first.</p>
            </header>

            <footer className="booking-footer">
              <div className="booking-actions">
                <Link to="/dashboard/slots">
                  <button className="button-secondary">Back to slots</button>
                </Link>
              </div>
            </footer>
          </div>
        </section>
      </main>
    );
  }

  const isMonthlySlot = selectedSlot === "P9" || selectedSlot === "P10";
  const MONTHLY_RATE = 25000;

  useEffect(() => {
    async function loadMonthlyDates() {
      setLoadingMonthly(true);
      setMonthlyError("");
      setAvailableDates([]);

      try {
        const res = await fetch(
          API_BASE + "/api/parka/monthly-availability?slot=" + selectedSlot
        );
        const data = await res.json();

        if (res.ok && data && Array.isArray(data.dates)) {
          setAvailableDates(data.dates);
        } else {
          setMonthlyError("Cannot load available months.");
        }
      } catch (err) {
        setMonthlyError("Cannot load available months.");
      } finally {
        setLoadingMonthly(false);
      }
    }

    if (isMonthlySlot) {
      loadMonthlyDates();
    }
  }, [isMonthlySlot, selectedSlot]);

  useEffect(() => {
    async function loadAvailability() {
      if (!selectedSlot || !selectedDate || isMonthlySlot) {
        setHours([]);
        return;
      }

      setLoadingHours(true);
      setHoursError("");
      setHours([]);

      try {
        const res = await fetch(
          API_BASE +
            "/api/parka/availability?slot=" +
            selectedSlot +
            "&date=" +
            selectedDate
        );
        const data = await res.json();

        if (res.ok && data && Array.isArray(data.hours)) {
          const normalizedHours = data.hours.map((h) => {
            if (typeof h === "string") {
              return { time: h, available: true };
            }
            return h;
          });
          setHours(normalizedHours);
        } else {
          setHoursError("Cannot load available times.");
        }
      } catch (err) {
        setHoursError("Cannot load available times.");
      } finally {
        setLoadingHours(false);
      }
    }

    if (!isMonthlySlot && selectedDate) {
      loadAvailability();
    }
  }, [selectedSlot, selectedDate, isMonthlySlot]);

  function handleDateChange(e) {
    setSelectedDate(e.target.value);
    setSelectedTimes([]);
  }

  function handleTimeClick(time, available) {
    if (!available) {
      return;
    }

    const exists = selectedTimes.includes(time);
    if (exists) {
      setSelectedTimes(selectedTimes.filter((t) => t !== time));
    } else {
      setSelectedTimes(selectedTimes.concat(time));
    }
  }

  function handleMonthlyMonthClick(monthLabel, isAvailable) {
    if (!isAvailable) return;
    setSelectedDate(monthLabel);
  }

  function handleContinue() {
    if (!selectedDate) {
      return;
    }

    const timesToSend = isMonthlySlot ? [] : selectedTimes;

    navigate("/dashboard/confirm", {
      state: {
        slotCode: selectedSlot,
        date: selectedDate,
        times: timesToSend,
        monthlyPrice: isMonthlySlot ? MONTHLY_RATE : null,
      },
    });
  }

  const canContinue =
    (isMonthlySlot && selectedDate) ||
    (!isMonthlySlot && selectedDate && selectedTimes.length > 0);

  const availableMonthSet = isMonthlySlot
    ? getAvailableMonthSet(availableDates)
    : new Set();

  return (
    <main className="booking-page">
      <section className="booking-card">
        <div className="booking-inner">
          <header className="booking-header">
            <div className="booking-logo-circle">
              <img src={logo} alt="Parka PH logo" />
            </div>
            <div className="booking-header-text">
              <h1 className="booking-title">
                Slot {selectedSlot} ·{" "}
                {isMonthlySlot ? "Monthly booking" : "Choose date and time"}
              </h1>
              <p className="booking-subtitle">
                {isMonthlySlot
                  ? "Lock in your monthly parking with a fixed flat rate."
                  : "Pick your date and hours to lock in your parking."}
              </p>
              {isMonthlySlot && (
                <p className="booking-price-highlight">
                  Monthly rate for this slot:{" "}
                  <strong>₱{MONTHLY_RATE.toLocaleString()}</strong>
                </p>
              )}
            </div>
          </header>

          <section className="picker-panel">
            <div className="picker-header">
              <h2 className="picker-title">
                {isMonthlySlot ? "Pick a month" : "Pick a date"}
              </h2>
              <p className="picker-subtitle">
                {isMonthlySlot
                  ? "Choose a billing month for your monthly parking (Feb–Dec 2026)."
                  : "Choose a date from the calendar then select your times."}
              </p>
            </div>

            {!isMonthlySlot && (
              <div className="date-picker">
                <input
                  type="date"
                  className="date-input"
                  value={selectedDate}
                  onChange={handleDateChange}
                />
              </div>
            )}

            {isMonthlySlot && (
              <div className="monthly-wrapper">
                {loadingMonthly && (
                  <p className="picker-subtitle">Loading available months...</p>
                )}
                {monthlyError && (
                  <p className="picker-error">{monthlyError}</p>
                )}

                {!loadingMonthly && !monthlyError && (
                  <div className="monthly-grid">
                    {ALL_MONTHS_2026.map((monthLabel) => {
                      const isAvailable =
                        availableMonthSet.size === 0 ||
                        availableMonthSet.has(monthLabel);
                      const isSelected = selectedDate === monthLabel;

                      return (
                        <button
                          key={monthLabel}
                          type="button"
                          disabled={!isAvailable}
                          className={
                            "date-chip" +
                            (isSelected ? " date-chip--selected" : "") +
                            (!isAvailable ? " date-chip--disabled" : "")
                          }
                          onClick={() =>
                            handleMonthlyMonthClick(monthLabel, isAvailable)
                          }
                        >
                          {monthLabel}
                        </button>
                      );
                    })}
                  </div>
                )}

                {isMonthlySlot && (
                  <p className="monthly-note">
                    This is a fixed monthly slot. Your total amount will be{" "}
                    <strong>₱{MONTHLY_RATE.toLocaleString()}</strong> for{" "}
                    <strong>{selectedDate || "your chosen month"}</strong>.
                  </p>
                )}
              </div>
            )}

            {!isMonthlySlot && selectedDate && (
              <div className="times-wrapper">
                {loadingHours && (
                  <p className="picker-subtitle">Loading available times...</p>
                )}
                {hoursError && (
                  <p className="picker-error">{hoursError}</p>
                )}
                {!loadingHours && !hoursError && (
                  <div className="picker-chips">
                    {hours.map((h) => {
                      const time = typeof h === "string" ? h : h.time;
                      const available =
                        typeof h === "string" ? true : h.available;
                      const isSelected = selectedTimes.includes(time);
                      const disabled = !available;

                      return (
                        <button
                          key={time}
                          type="button"
                          disabled={disabled}
                          className={
                            "time-chip" +
                            (isSelected ? " time-chip--selected" : "") +
                            (disabled ? " time-chip--disabled" : "")
                          }
                          onClick={() => handleTimeClick(time, available)}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {isMonthlySlot && selectedDate && (
              <div className="picker-subtitle">
                Monthly slot will use{" "}
                <strong>{selectedDate}</strong> as your billing month.
              </div>
            )}
          </section>

          <footer className="booking-footer">
            <div className="booking-selection">
              Slot:
              <span className="selection-pill">{selectedSlot}</span>
              <span> · Date:</span>
              <span className="selection-pill">
                {selectedDate || "None"}
              </span>
              {!isMonthlySlot && (
                <>
                  <span> · Times:</span>
                  <span className="selection-pill">
                    {selectedTimes.length > 0
                      ? selectedTimes.join(", ")
                      : "None"}
                  </span>
                </>
              )}
              {isMonthlySlot && (
                <>
                  <span> · Monthly rate:</span>
                  <span className="selection-pill">
                    ₱{MONTHLY_RATE.toLocaleString()}
                  </span>
                </>
              )}
            </div>

            <div className="booking-actions">
              <Link to="/dashboard/slots">
                <button className="button-secondary">Change slot</button>
              </Link>
              <button
                className="button-main"
                disabled={!canContinue}
                onClick={handleContinue}
              >
                Continue
              </button>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}

export default BookingPage;
