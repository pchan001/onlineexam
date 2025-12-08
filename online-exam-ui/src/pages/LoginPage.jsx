/*
    Team: SWE4724 Capstone Project - Fall 2025
    Owner: Preethi Chandrashekar
    Client/Mentor: Prof. Yan Huang
    Description: The login page has the login username, password and login api validation screen
*/

// src/pages/LoginPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/apiClient";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/login/", {
        email: usernameOrEmail, // backend expects email
        password,
      });
      login(res.data);
      navigate("/dashboard");
    } catch (err) {
      const msg =
        err.response?.data?.detail || "Login failed. Check email/password.";
      setError(msg);
    }
  };

  return (
    <div className="login-page" >
      {/* Top bar */}
      <header className="login-header">
        <div className="login-title">Online Exam System</div>

        <div className="login-header-right">
          <form className="login-header-form" onSubmit={handleSubmit}>
            <label className="login-label">
              Username
              <input
                type="text"
                className="login-input"
                value={usernameOrEmail}
                onChange={(e) => setUsernameOrEmail(e.target.value)}
              />
            </label>

            <label className="login-label">
              Password
              <input
                type="password"
                className="login-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

          {error && <div className="login-error">{error}</div>}
        </div>
      </header>

      {/* thin horizontal line under header */}
      <div className="login-divider" />

      {/* Main body with Updates */}
      <main className="login-body">
        <section className="login-updates">
          <h2 className="login-updates-title">Updates</h2>
          <ul className="login-updates-list">
            <li>Nov 2025: New Exams were added under Topic1</li>
            <li>July 2025: Exam questions under Topic2 were updated</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
