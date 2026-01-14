import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { resetPasswordApi } from "../../api/auth.api";
import toast from "react-hot-toast";

export default function ResetPassword() {
  const navigate = useNavigate();
  const email = localStorage.getItem("resetEmail") || "";

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const isPasswordStrong = (password) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(password);

  useEffect(() => {
    if (!email) {
      navigate("/forgot-password");
    }
  }, [email, navigate]);

  const submit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!otp.trim() || !newPassword.trim()) {
      toast.error("All fields are required");
      return;
    }

    if (!isPasswordStrong(newPassword)) {
      toast.error(
        "Password must be at least 6 characters and contain uppercase, lowercase, and a number"
      );
      return;
    }

    setLoading(true);

    try {
      await resetPasswordApi({
        email,
        otp: otp.trim(),
        newPassword: newPassword.trim(),
      });

      toast.success("Password reset successfully");
      localStorage.removeItem("resetEmail");
      navigate("/login");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Password reset failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section>
        <form className="login-card" onSubmit={submit}>
          <legend className="login-title">Reset Password</legend>

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />

          <label className="show-password">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            Show password
          </label>

          <p className="password-hint">
            Must be at least 6 characters, include uppercase, lowercase, and a
            number
          </p>

          <button type="submit" disabled={loading}>
            {loading ? "Resetting..." : "Reset Password"}
          </button>

          <p className="login-return">
            Remembered your password?{" "}
            <Link to="/login" className="Signup-link">
              Login
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
