import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "./ConfirmPage.css";
import { API_BASE } from "../api";

function calculateTotal(times, vehicleType) {
  let total = 0;

  if (Array.isArray(times)) {
    times.forEach((time) => {
      const hour = parseInt(time.split(":")[0], 10);

      const isRush =
        (hour >= 6 && hour < 8) ||
        (hour >= 11 && hour < 13);

      if (isRush) {
        total += 50;
      } else {
        total += 20;
      }
    });
  }

  if (vehicleType === "HYBRID") {
    total += 200;
  }

  return total;
}

function ConfirmPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    slotCode = null,
    date = "",
    times = [],
    monthlyPrice = null,
  } = location.state || {};

  const [name, setName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [secondaryNumber, setSecondaryNumber] = useState("");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyNumber, setEmergencyNumber] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [plateNumber, setPlateNumber] = useState("");
  const [licenseImageUrl, setLicenseImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  if (!slotCode || !date) {
    return (
      <main className="confirm-page">
        <section className="confirm-card">
          <div className="confirm-inner">
            <h1 className="confirm-title">No booking data</h1>
            <p className="confirm-subtitle">
              Please go back and choose a slot and date.
            </p>
            <div className="confirm-buttons">
              <Link to="/dashboard/slots" className="button-secondary">
                Back to slots
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const isMonthlySlot = slotCode === "P9" || slotCode === "P10";
  const MONTHLY_RATE = monthlyPrice ?? 25000;

  const totalAmount = isMonthlySlot
    ? MONTHLY_RATE
    : calculateTotal(times, vehicleType);

  async function handleLicenseChange(e) {
    const file = e.target.files[0];
    if (!file) {
      return;
    }

    const formData = new FormData();
    formData.append("license", file);

    try {
      setUploading(true);
      setError("");
      const res = await fetch(API_BASE + "/api/parka/upload/license", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data && data.fileUrl) {
        const fullUrl = API_BASE + "/api/parka" + data.fileUrl;
        setLicenseImageUrl(fullUrl);
      } else {
        setError(data.message || "Cannot upload license. Please try again.");
      }
    } catch (err) {
      setError("Cannot upload license. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  function validateForm() {
    if (!name) return "Name is required.";
    if (!contactNumber) return "Contact number is required.";
    if (!emergencyName) return "Emergency contact name is required.";
    if (!emergencyNumber) return "Emergency contact number is required.";
    if (!vehicleType) return "Vehicle type is required.";
    if (!plateNumber) return "Plate number is required.";
    if (!licenseImageUrl) return "Please upload your license image.";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);
      const res = await fetch(API_BASE + "/api/parka/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slotCode: slotCode,
          date: date,
          times: times,
          name: name,
          contactNumber: contactNumber,
          secondaryNumber: secondaryNumber,
          emergencyName: emergencyName,
          emergencyNumber: emergencyNumber,
          vehicleType: vehicleType,
          plateNumber: plateNumber,
          licenseImageUrl: licenseImageUrl,
          totalAmount: totalAmount,
          isMonthly: isMonthlySlot,
        }),
      });

      const data = await res.json();

      if (res.ok && data && data.data && data.data._id) {
        navigate("/dashboard/summary/" + data.data._id);
      } else {
        setError(data.message || "Cannot save booking. Please try again.");
      }
    } catch (err) {
      setError("Cannot save booking. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function handleBack() {
    navigate("/dashboard/book", {
      state: {
        slot: slotCode,
        date: date,
        times: times,
        monthlyPrice: isMonthlySlot ? MONTHLY_RATE : null,
      },
    });
  }

  return (
    <main className="confirm-page">
      <section className="confirm-card">
        <div className="confirm-inner">
          <header className="confirm-header">
            <h1 className="confirm-title">Booking summary</h1>
            <p className="confirm-subtitle">
              Review your details, upload your license, and confirm to lock in
              your slot.
            </p>
          </header>

          <div className="confirm-summary">
            <h2 className="summary-title">Your parking details</h2>
            <p>
              Slot: <span className="summary-value">{slotCode}</span>
            </p>
            <p>
              Date: <span className="summary-value">{date}</span>
            </p>
            <p>
              Times:{" "}
              <span className="summary-value">
                {times && times.length > 0 ? times.join(", ") : "Monthly"}
              </span>
            </p>
            <p>
              Total:{" "}
              <span className="summary-value">
                ₱{totalAmount.toLocaleString()}
              </span>
            </p>
          </div>

          {error && <p className="confirm-error">{error}</p>}

          <form onSubmit={handleSubmit} className="confirm-form">
            <h2 className="section-title">Contact details</h2>
            <input
              type="text"
              placeholder="Full name*"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Contact number*"
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
            />
            <input
              type="text"
              placeholder="Secondary number (optional)"
              value={secondaryNumber}
              onChange={(e) => setSecondaryNumber(e.target.value)}
            />
            <input
              type="text"
              placeholder="Emergency contact name*"
              value={emergencyName}
              onChange={(e) => setEmergencyName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Emergency contact number*"
              value={emergencyNumber}
              onChange={(e) => setEmergencyNumber(e.target.value)}
            />

            <h2 className="section-title">Vehicle details</h2>

            <select
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
            >
              <option value="">Select vehicle type*</option>
              <option value="HYBRID">HYBRID (electric)</option>
              <option value="NON-HYBRID">NON HYBRID</option>
            </select>

            <input
              type="text"
              placeholder="Plate number*"
              value={plateNumber}
              onChange={(e) => setPlateNumber(e.target.value)}
            />

            <h2 className="section-title">Upload license</h2>
            <input type="file" accept="image/*" onChange={handleLicenseChange} />
            {uploading && <p className="upload-text">Uploading license...</p>}
            {licenseImageUrl && (
              <div className="license-preview">
                <img src={licenseImageUrl} alt="License preview" />
              </div>
            )}

            <div className="confirm-buttons">
              <button
                type="button"
                className="button-secondary"
                onClick={handleBack}
              >
                Go back
              </button>
              <button
                type="submit"
                className="button-main"
                disabled={saving}
              >
                {saving ? "Saving..." : "Confirm booking"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default ConfirmPage;
