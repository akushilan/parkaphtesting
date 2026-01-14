import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { forgotPasswordApi } from "../../api/auth.api";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);

    try {
      await forgotPasswordApi({ email });
      toast.success("Password reset OTP sent to your email");

      localStorage.setItem("resetEmail", email);

      navigate("/reset-password");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to send reset email"
      );
    } finally {
      setLoading(false);
    }
  };


    return (
    <main className="login-page">
      <section>
        <form className="login-card" onSubmit={submit}>
          <legend className="login-title">Forgot Password</legend>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Reset OTP"}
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
    )
} 