import { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { verifyOtpApi, resendOtpApi } from "../../api/auth.api";
import toast from "react-hot-toast";

export default function VerifyOtp() {
  const location = useLocation();
  const navigate = useNavigate();

  const storedEmail =
    location.state?.email ||
    localStorage.getItem("pendingEmail") ||
    "";

  const [email] = useState(storedEmail);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    if (!email) {
      navigate("/signup");
    }
  }, [email, navigate]);

  const submit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!otp.trim()) {
      toast.error("OTP is required");
      return;
    }

    setLoading(true);
    try {
      await verifyOtpApi({ email, otp: otp.trim() });

      toast.success("Account verified successfully");
      localStorage.removeItem("pendingEmail");

      navigate("/login");
    } catch (error) {
      if (error.response?.status === 429) {
        toast.error("Too many attempts. Please wait");
      } else {
        toast.error(error.response?.data?.message || "Invalid OTP");
      }
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    if (resending || !email) return;

    setResending(true);
    try {
      await resendOtpApi({ email });
      toast.success("New OTP sent to your email");
    } catch (error) {
      if (error.response?.status === 429) {
        toast.error("Too many requests. Please wait.");
      } else {
        toast.error(
          error.response?.data?.message || "Failed to resend OTP"
        );
      }
    } finally {
      setResending(false);
    }
  };

  return (
    <main className="login-page">
      <section>
        <form className="login-card" onSubmit={submit}>
          <legend className="login-title">Verify Email</legend>

          <p className="login-return">
            OTP sent to <strong>{email}</strong>
          </p>

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Verifying..." : "Verify Account"}
          </button>

          <button
            type="button"
            onClick={resend}
            disabled={resending}
            className="resend-btn"
          >
            {resending ? "Resending..." : "Resend OTP"}
          </button>

          <p className="login-return">
            Already verified?{" "}
            <Link to="/login" className="Signup-link">
              Login
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
