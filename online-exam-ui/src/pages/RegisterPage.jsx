// src/pages/RegisterPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/apiClient";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  // top-right header login fields
  const [headerUser, setHeaderUser] = useState("");
  const [headerPass, setHeaderPass] = useState("");
  const [headerError, setHeaderError] = useState("");

  // registration panel fields
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [regError, setRegError] = useState("");
  const [regMessage, setRegMessage] = useState("");

  const handleHeaderLogin = async (e) => {
    e.preventDefault();
    setHeaderError("");

    try {
      const res = await api.post("/login/", {
        email: headerUser,
        password: headerPass,
      });
      login(res.data);
      navigate("/dashboard");
    } catch (err) {
      const msg =
        err.response?.data?.detail || "Login failed. Check email/password.";
      setHeaderError(msg);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setRegError("");
    setRegMessage("");

    try {
      await api.post("/register/", form);
      setRegMessage("User registered successfully. You can now login.");
      // optionally redirect: navigate("/");
    } catch (err) {
      setRegError("Registration failed. Try a different email.");
    }
  };

  const handleClear = () => {
    setForm({ name: "", email: "", password: "" });
    setRegError("");
    setRegMessage("");
  };

  return (
    <div className="login-page ">
      {/* Top header – same as login mock */}
      <header className="login-header">
        <div className="login-title">Online Exam System</div>

        <div className="login-header-right">
          <form className="login-header-form" onSubmit={handleHeaderLogin}>
            <label className="login-label">
              Username
              <input
                type="text"
                className="login-input"
                value={headerUser}
                onChange={(e) => setHeaderUser(e.target.value)}
              />
            </label>

            <label className="login-label">
              Password
              <input
                type="password"
                className="login-input"
                value={headerPass}
                onChange={(e) => setHeaderPass(e.target.value)}
              />
            </label>

            <button type="submit" className="login-button">
              Login
            </button>
          </form>

          <div className="login-links-row">
            <Link to="/forgot" className="login-link">
              Forgot password
            </Link>
            <span className="login-link-separator" />
            <Link to="/register" className="login-link">
              Register
            </Link>
          </div>

          {headerError && <div className="login-error">{headerError}</div>}
        </div>
      </header>

      {/* thin line under header */}
      <div className="login-divider" />

      {/* Registration body */}
      <main className="reg-body">
        <div className="reg-panel">
          <div className="reg-panel-title">User Registration</div>

          <form className="reg-form">
            <div className="reg-row">
              <label className="reg-label">Username</label>
              <input
                name="name"
                className="reg-input"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="reg-row">
              <label className="reg-label">Email address</label>
              <input
                name="email"
                type="email"
                className="reg-input"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="reg-row">
              <label className="reg-label">Password</label>
              <input
                name="password"
                type="password"
                className="reg-input"
                value={form.password}
                onChange={handleChange}
              />
            </div>
          </form>

          {regMessage && <div className="reg-message">{regMessage}</div>}
          {regError && <div className="reg-error">{regError}</div>}
        </div>

        <div className="reg-buttons">
          <button className="reg-btn reg-btn-primary" onClick={handleRegister}>
            Register
          </button>
          <button
            className="reg-btn reg-btn-clear"
            type="button"
            onClick={handleClear}
          >
            Clear
          </button>
        </div>
      </main>
    </div>
  );
}
