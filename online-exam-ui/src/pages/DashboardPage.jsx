/*
    Team: SWE4724 Capstone Project - Fall 2025
    Owner: Preethi Chandrashekar
    Client/Mentor: Prof. Yan Huang
    Description: The dashoard page is the main page after the login, which displays the exams and navigation
*/

// src/pages/DashboardPage.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState("Topic1-Exam1");

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);

  if (!user) return null;

  // 👇 This is the ONLY "logic" you really need:
  const goToExam = (examid, label) => {
    setActiveItem(label);        // just for underline / active state
    navigate(`/exam/${examid}`); // ExamPage will read :examid
  };

  return (
    <div className="dash-page ">
      {/* HEADER */}
      <header className="dash-header">
        <div className="dash-title">Online Exam System</div>

        <div className="dash-header-right">
          <span className="dash-header-username-label">Username</span>
          <input
            className="dash-header-username-input"
            value={user.name || ""}
            readOnly
          />
          <button className="dash-logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <div className="dash-divider" />

      {/* MAIN LAYOUT */}
      <div className="dash-main">
        {/* LEFT SIDEBAR */}
        <aside className="dash-sidebar">
          <div className="dash-sidebar-section">
            <div className="dash-sidebar-heading">Topic1</div>

            <div
              className={`dash-sidebar-item ${
                activeItem === "Topic1-Exam1" ? "active" : ""
              }`}
              onClick={() => goToExam(1, "Topic1-Exam1")}
            >
              Exam1
            </div>

            <div
              className={`dash-sidebar-item ${
                activeItem === "Topic1-Exam2" ? "active" : ""
              }`}
              onClick={() => goToExam(2, "Topic1-Exam2")}
            >
              Exam2
            </div>
          </div>

          <div className="dash-sidebar-section">
            <div className="dash-sidebar-heading">Topic2</div>

            <div
              className={`dash-sidebar-item ${
                activeItem === "Topic2-Exam1" ? "active" : ""
              }`}
              onClick={() => goToExam(3, "Topic2-Exam1")}
            >
              Exam1
            </div>

            <div
              className={`dash-sidebar-item ${
                activeItem === "Topic2-Exam2" ? "active" : ""
              }`}
              onClick={() => goToExam(4, "Topic2-Exam2")}
            >
              Exam2
            </div>
          </div>

          <div
            className={`dash-sidebar-item ${
              activeItem === "Previous" ? "active" : ""
            }`}
            style={{ marginTop: "24px" }}
            onClick={() => setActiveItem("Previous")}
          >
            Previous Exams
          </div>
        </aside>

        {/* RIGHT: INSTRUCTIONS */}
        <main className="dash-content">
          <section className="dash-instructions">
            <h2>Instructions</h2>
            <ul>
              <li>
                Start taking the exam by select the topic -&gt; exam paper from
                the left side panel.
              </li>
              <li>
                To finish the exam, click on the <strong>End</strong> button at
                the top of the exam screen.
              </li>
              <li>
                To include timer-based exam click on the{" "}
                <strong>Timer on</strong> checkbox (on the exam screen).
              </li>
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
