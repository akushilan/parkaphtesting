import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./PaymentsPage.css";
import { API_BASE } from "../api";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

function PaymentsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const {
    bookingId,
    amount,
    slotCode,
    date,
    times = [],
    vehicleType,
    plateNumber,
    name,
    isMonthly
  } = location.state || {};

  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  if (!bookingId || !amount) {
    return (
      <main className="payments-page">
        <div className="payments-card">
          <h1>Checkout</h1>
          <p className="payments-subtitle">
            No booking data found. Please go back to your summary.
          </p>
          <div className="payments-actions">
            <button
              className="payments-button payments-button-secondary"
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

  let rushCount = 0;
  let normalCount = 0;

  times.forEach(function (time) {
    const hour = parseInt(time.split(":")[0], 10);
    const isRush =
      (hour >= 6 && hour < 8) ||
      (hour >= 11 && hour < 13);
    if (isRush) {
      rushCount += 1;
    } else {
      normalCount += 1;
    }
  });

  const rushAmount = rushCount * 50;
  const normalAmount = normalCount * 20;
  const hybridFee = vehicleType === "HYBRID" ? 200 : 0;

  async function handlePay(e) {
    e.preventDefault();
    if (!stripe || !elements) {
      return;
    }

    setError("");
    setPaying(true);

    try {
      const res = await fetch(API_BASE + "/api/parka/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount: amount,
          bookingId: bookingId
        })
      });

      const data = await res.json();

      if (!res.ok || !data.clientSecret) {
        setError(data.message || "Cannot start payment.");
        setPaying(false);
        return;
      }

      const cardElement = elements.getElement(CardElement);

      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: cardElement
        }
      });

      if (result.error) {
        setError(result.error.message || "Payment failed.");
        setPaying(false);
        navigate("/dashboard/summary/" + bookingId);
        return;
      }

      if (
        result.paymentIntent &&
        result.paymentIntent.status === "succeeded"
      ) {
        await fetch(
          API_BASE + "/api/parka/bookings/" + bookingId + "/payment",
          { method: "PATCH" }
        );
        setPaying(false);
        navigate("/dashboard/success/" + bookingId);
      } else {
        setError("Payment was not completed.");
        setPaying(false);
        navigate("/dashboard/summary/" + bookingId);
      }
    } catch (err) {
      setError("Payment error. Please try again.");
      setPaying(false);
      navigate("/dashboard/summary/" + bookingId);
    }
  }

  return (
    <main className="payments-page">
      <div className="payments-card">
        <h1>Checkout</h1>
        <p className="payments-subtitle">
          Review your breakdown and pay securely to lock in your slot.
        </p>

        <section className="payments-section">
          <h2>Booking details</h2>
          <p>Slot: <strong>{slotCode}</strong></p>
          <p>Date: <strong>{date}</strong></p>
          <p>
            Type:{" "}
            <strong>{isMonthly ? "Monthly booking" : "Hourly booking"}</strong>
          </p>
          <p>
            Time:{" "}
            <strong>
              {isMonthly
                ? "Monthly"
                : times.length > 0
                ? times.join(", ")
                : "None"}
            </strong>
          </p>
          <p>Name: <strong>{name}</strong></p>
          <p>Plate number: <strong>{plateNumber}</strong></p>
        </section>

        <section className="payments-section">
          <h2>Breakdown of fees</h2>
          {isMonthly ? (
            <>
              <p>Monthly slot: <strong>₱{amount.toLocaleString()}</strong></p>
              <p className="payments-total">
                Total amount: <strong>₱{amount.toLocaleString()}</strong>
              </p>
            </>
          ) : (
            <>
              <p>
                Hours:{" "}
                <strong>
                  ₱20 x {normalCount}hr = ₱{normalAmount.toLocaleString()}
                </strong>
              </p>
              <p>
                Rush hours:{" "}
                <strong>
                  ₱50 x {rushCount}hr = ₱{rushAmount.toLocaleString()}
                </strong>
              </p>
              <p>
                Additional fees:{" "}
                <strong>
                  {hybridFee > 0
                    ? `₱${hybridFee.toLocaleString()} (HYBRID)`
                    : "₱0"}
                </strong>
              </p>
              <p className="payments-total">
                Total amount: <strong>₱{amount.toLocaleString()}</strong>
              </p>
            </>
          )}
        </section>

        <form className="payments-form" onSubmit={handlePay}>
          <h2>Card details</h2>
          <div className="payments-card-element">
            <CardElement />
          </div>

          {error && <p className="payments-error">{error}</p>}

          <div className="payments-actions">
            <button
              type="submit"
              className="payments-button payments-button-primary"
              disabled={paying}
            >
              {paying ? "Processing..." : "Pay now"}
            </button>
            <button
              type="button"
              className="payments-button payments-button-secondary"
              onClick={function () {
                navigate("/dashboard/summary/" + bookingId);
              }}
            >
              Back to summary
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default PaymentsPage;
