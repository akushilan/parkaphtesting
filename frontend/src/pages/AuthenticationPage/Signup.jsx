import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { registerApi } from "../../api/auth.api";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordStrong = (password) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(password);

  const submit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setShowPassword(false);

    if (!isPasswordStrong(form.password)) {
      toast.error(
        "Password must be at least 6 characters and contain uppercase, lowercase, and a number"
      );
      return;
    }

    setLoading(true);

    try {
      await registerApi(form);

      localStorage.setItem("pendingEmail", form.email);

      toast.success("Account created! Please verify your email");

      navigate("/verify-otp");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section>
        <form className="login-card" onSubmit={submit}>
          <legend className="login-title">Create Account</legend>

          <input
            type="text"
            placeholder="Full name"
            value={form.fullname}
            onChange={(e) =>
              setForm({ ...form, fullname: e.target.value })
            }
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            required
          />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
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

          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </button>

          <p className="login-return">
            Already have an account?{" "}
            <Link to="/login" className="Signup-link">
              Login
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
