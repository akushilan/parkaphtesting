import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./SummaryPage.css";
import { API_BASE } from "../api";

function calculateTotal(times, vehicleType) {
  let total = 0;

  if (Array.isArray(times)) {
    times.forEach(function (time) {
      const hour = parseInt(time.split(":")[0], 10);
      const rush = (hour >= 6 && hour <= 8) || (hour >= 11 && hour <= 13);
      total += rush ? 50 : 20;
    });
  }

  if (vehicleType === "HYBRID") {
    total += 200;
  }

  return total;
}

function SummaryPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(function () {
    async function load() {
      try {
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
      <main className="summary-page">
        <div className="summary-card">
          <p>Loading booking...</p>
        </div>
      </main>
    );
  }

  if (error || !booking) {
    return (
      <main className="summary-page">
        <div className="summary-card">
          <h1>Booking summary</h1>
          <p>{error || "Booking not found."}</p>
          <div className="summary-actions">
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

  const isMonthly =
    booking.slotCode === "P9" ||
    booking.slotCode === "P10" ||
    booking.isMonthly;

  const timesDisplay = isMonthly
    ? "Monthly"
    : booking.times && booking.times.length > 0
    ? booking.times.join(", ")
    : "None";

  const totalAmount =
    typeof booking.totalAmount === "number"
      ? booking.totalAmount
      : isMonthly
      ? 25000
      : calculateTotal(booking.times || [], booking.vehicleType);

  function handleCheckout() {
    navigate("/dashboard/payments", {
      state: {
        bookingId: booking._id,
        amount: totalAmount,
        slotCode: booking.slotCode,
        date: booking.date,
        times: booking.times,
        vehicleType: booking.vehicleType,
        plateNumber: booking.plateNumber,
        name: booking.name,
        isMonthly: isMonthly
      }
    });
  }

  function handleBack() {
    navigate("/dashboard/confirm", {
      state: {
        slotCode: booking.slotCode,
        date: booking.date,
        times: booking.times || [],
        name: booking.name || "",
        contactNumber: booking.contactNumber || "",
        secondaryNumber: booking.secondaryNumber || "",
        emergencyName: booking.emergencyName || "",
        emergencyNumber: booking.emergencyNumber || "",
        vehicleType: booking.vehicleType || "",
        plateNumber: booking.plateNumber || "",
        licenseImageUrl: booking.licenseImageUrl || "",
        monthlyPrice: isMonthly ? totalAmount : null
      }
    });
  }

  function handleViewQR() {
    navigate("/dashboard/success/" + booking._id);
  }

  return (
    <main className="summary-page">
      <div className="summary-card">
        <h1>Booking summary</h1>
        <p className="summary-subtitle">
          Here’s a quick recap of your parking details before you proceed.
        </p>

        <section className="summary-section">
          <h2>Booking details</h2>
          <p>
            Slot: <strong>{booking.slotCode}</strong>
          </p>
          <p>
            Date: <strong>{booking.date}</strong>
          </p>
          <p>
            Time: <strong>{timesDisplay}</strong>
          </p>
          <p>
            Total amount:{" "}
            <strong>₱{Number(totalAmount).toLocaleString()}</strong>
          </p>
          <p>
            Payment status:{" "}
            <strong>{booking.paymentStatus || "PENDING"}</strong>
          </p>
        </section>

        <section className="summary-section">
          <h2>Contact details</h2>
          <p>
            Name: <strong>{booking.name}</strong>
          </p>
          <p>
            Contact number: <strong>{booking.contactNumber}</strong>
          </p>
          <p>
            Secondary number:{" "}
            <strong>{booking.secondaryNumber || "None"}</strong>
          </p>
          <p>
            Emergency contact name: <strong>{booking.emergencyName}</strong>
          </p>
          <p>
            Emergency contact number:{" "}
            <strong>{booking.emergencyNumber}</strong>
          </p>
        </section>

        <section className="summary-section">
          <h2>Vehicle details</h2>
          <p>
            Vehicle type: <strong>{booking.vehicleType}</strong>
          </p>
          <p>
            Plate number: <strong>{booking.plateNumber}</strong>
          </p>
        </section>

        <section className="summary-section">
          <h2>License</h2>
          {booking.licenseImageUrl ? (
            <img
              src={booking.licenseImageUrl}
              alt="License"
              className="summary-license-img"
            />
          ) : (
            <p>No license image saved.</p>
          )}
        </section>

        <div className="summary-actions">
          {booking.paymentStatus === "PAID" ? (
            <>
              <button onClick={handleViewQR}>View my QR</button>
              <button onClick={handleBack}>Edit details</button>
            </>
          ) : (
            <>
              <button onClick={handleCheckout}>Proceed to checkout</button>
              <button onClick={handleBack}>Go back</button>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export default SummaryPage;
