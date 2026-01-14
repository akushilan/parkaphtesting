import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import "./Auth.css";
import logo from "../../assets/parka-ph-logo.png";

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  if (loading) return null;

  const submit = async (e) => {
    e.preventDefault();
    setShowPassword(false);

    try {
      await login(form);
      navigate("/dashboard"); // edit this to our Landing page
    } catch (error) {
      toast.error("Invalid credentials or account not verified");
    }
  };

  return (
    <main className="login-page">
      <section>
        <form className="login-card" onSubmit={submit}>
          <legend className="login-title">
            <span>Ka-Parka login</span>
            <img src={logo} alt="Parka PH" className="car-logo" />
          </legend>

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

          <button type="submit">Login</button>

          <div className="links">
            <Link to="/signup" className="Signup-link">
              SignUp
            </Link>
            <Link to="/forgot-password" className="Signup-link">
              Forgot Password
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
