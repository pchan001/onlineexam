/*
    Team: SWE4724 Capstone Project - Fall 2025
    Owner: Preethi Chandrashekar
    Client/Mentor: Prof. Yan Huang
    Description: The forgot page will be used request the password
*/

// src/pages/ForgotPasswordPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/apiClient";
import { useAuth } from "../context/AuthContext";

export default function ForgotPasswordPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  // top-right header login fields
  const [headerUser, setHeaderUser] = useState("");
  const [headerPass, setHeaderPass] = useState("");
  const [headerError, setHeaderError] = useState("");

  // forgot password panel field
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [fpError, setFpError] = useState("");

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

  const handleReset = async (e) => {
    e.preventDefault();
    setMessage("");
    setFpError("");

    try {
      const res = await api.post("/forgot-password/", { email });
      setMessage(res.data.detail || "Password reset link sent (mock).");
    } catch (err) {
      setFpError(err.response?.data?.detail || "Email not found.");
    }
  };

  return (
    <div className="login-page ">
      {/* Top bar – same as login mock */}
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

      {/* Body – forgot password panel */}
      <main className="fp-body">
        <div className="fp-panel">
          <div className="fp-panel-title">Forgot Password</div>

          <form className="fp-form" onSubmit={handleReset}>
            <label className="fp-label">
              Email address
              <input
                type="email"
                className="fp-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            {message && <div className="fp-message">{message}</div>}
            {fpError && <div className="fp-error">{fpError}</div>}
          </form>
        </div>

        <button className="fp-reset-btn" onClick={handleReset}>
          Reset Password
        </button>
      </main>
    </div>
  );
}
