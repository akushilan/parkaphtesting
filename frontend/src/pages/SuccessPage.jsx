import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./SuccessPage.css";
import { API_BASE } from "../api";

function SuccessPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(function () {
    async function load() {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(API_BASE + "/api/parka/bookings/" + id);
        const data = await res.json();
        if (res.ok && data && data.data) {
          setBooking(data.data);
        } else {
          setError("Cannot load booking.");
        }
      } catch (err) {
        setError("Cannot load booking.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <main className="success-page">
        <div className="success-card">
          <h1 className="success-title">Entry QR</h1>
          <p className="success-subtitle">Loading booking...</p>
        </div>
      </main>
    );
  }

  if (error || !booking) {
    return (
      <main className="success-page">
        <div className="success-card">
          <h1 className="success-title">Entry QR</h1>
          <p className="success-subtitle">{error || "Booking not found."}</p>
          <div className="success-actions">
            <button
              onClick={function () {
                navigate("/dashboard/slots");
              }}
            >
              Back to slots
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (booking.paymentStatus !== "PAID") {
    return (
      <main className="success-page">
        <div className="success-card">
          <h1 className="success-title">Entry QR</h1>
          <p className="success-subtitle">
            This booking is not paid yet. Please complete the payment first.
          </p>
          <div className="success-actions">
            <button
              onClick={function () {
                navigate("/dashboard/summary/" + booking._id);
              }}
            >
              Back to summary
            </button>
          </div>
        </div>
      </main>
    );
  }

  const isMonthly =
    booking.slotCode === "P9" ||
    booking.slotCode === "P10" ||
    booking.isMonthly;

  const timeLabel =
    isMonthly && (!booking.times || booking.times.length === 0)
      ? "Monthly"
      : booking.times && booking.times.length > 0
      ? booking.times.join(", ")
      : "None";

  const qrData = JSON.stringify({
    bookingId: booking._id,
    slotCode: booking.slotCode,
    date: booking.date,
    times: booking.times || [],
    name: booking.name
  });

  const qrUrl =
    "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=" +
    encodeURIComponent(qrData);

  return (
    <main className="success-page">
      <div className="success-card">
        <div className="success-left">
          <h1 className="success-title">Payment successful 🎉</h1>
          <p className="success-subtitle">
            Show this QR code at the entry or exit of the parking.
          </p>

          <section className="success-section">
            <h2 className="success-section-title">Booking details</h2>
            <div className="success-details">
              <p>
                <span className="success-label">Slot: </span>
                <span className="success-value">{booking.slotCode}</span>
              </p>
              <p>
                <span className="success-label">Date: </span>
                <span className="success-value">{booking.date}</span>
              </p>
              <p>
                <span className="success-label">Time: </span>
                <span className="success-value">{timeLabel}</span>
              </p>
              <p>
                <span className="success-label">Name: </span>
                <span className="success-value">{booking.name}</span>
              </p>
              <p>
                <span className="success-label">Payment status: </span>
                <span className="success-value">
                  {booking.paymentStatus || "PENDING"}
                </span>
              </p>
            </div>
          </section>

          <div className="success-actions">
            <button
              className="success-button-main"
              onClick={function () {
                navigate("/dashboard/summary/" + booking._id);
              }}
            >
              Back to summary
            </button>
          </div>
        </div>

        <div className="success-right">
          <p className="success-qr-title">Entry / Exit QR</p>
          <div className="qr-wrapper">
            <img src={qrUrl} alt="Booking QR" className="success-qr-img" />
          </div>
          <p className="qr-note">
            Keep this QR safe. Show it to the guard when you arrive or exit.
          </p>
        </div>
      </div>
    </main>
  );
}

export default SuccessPage;
