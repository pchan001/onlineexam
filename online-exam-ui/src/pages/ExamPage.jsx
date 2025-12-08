/*
    Team: SWE4724 Capstone Project - Fall 2025
    Owner: Preethi Chandrashekar
    Client/Mentor: Prof. Yan Huang
    Description: The exam page is used for creating the exam taking page
*/

// src/pages/ExamPage.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/apiClient";

export default function ExamPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { examid } = useParams(); // from /exam/:examid

  const [exam, setExam] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // questionid -> choiceid

  useEffect(() => {
    if (!user) {
      navigate("/");
      return;
    }

    const loadExam = async () => {
      try {
        const res = await api.get(
          `/exams/${examid}/detail_with_questions/`
        );
        setExam(res.data);
      } catch (err) {
        console.error("Error loading exam:", err);
      }
    };

    loadExam();
  }, [user, navigate, examid]);

  if (!user) return null;
  if (!exam) {
    return (
      <div className="dash-page ">
        <header className="dash-header">
          <div className="dash-title">Online Exam System</div>
        </header>
        <div className="dash-divider" />
        <div style={{ padding: "40px", color: "#fff" }}>Loading exam...</div>
      </div>
    );
  }

  const questions = exam.questions || [];
  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];

  const handleChoiceSelect = (choiceid) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.questionid]: choiceid,
    }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((idx) => idx + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((idx) => idx - 1);
    }
  };

  const handleEnd = () => {
    // Here you could POST answers to backend if needed
    // api.post("/responses/bulk/", { examid, answers })
    alert("Exam finished!"); 
    navigate("/dashboard");
  };

  return (
    <div className="dash-page">
      {/* HEADER (same style as dashboard) */}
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

      <div className="exam-layout">
        {/* LEFT SIDEBAR (static topics just for UI) */}
        <aside className="dash-sidebar">
          <div className="dash-sidebar-section">
            <div className="dash-sidebar-heading">Topic1</div>
            <div className="dash-sidebar-item">Exam1</div>
            <div className="dash-sidebar-item">Exam2</div>
          </div>

          <div className="dash-sidebar-section">
            <div className="dash-sidebar-heading">Topic2</div>
            <div className="dash-sidebar-item">Exam1</div>
            <div className="dash-sidebar-item">Exam2</div>
          </div>

          <div className="dash-sidebar-item">Previous Exams</div>
        </aside>

        {/* MAIN EXAM AREA */}
        <main className="exam-main">
          {/* Top info bar */}
          <div className="exam-top-bar">
            <div className="exam-selected">
              Selected:{" "}
              <em>
                Topic1 {"->"} {exam.title}
              </em>
            </div>

            <div className="exam-qcount">
              Questions: {currentIndex + 1} / {totalQuestions || 1}
            </div>

            <button className="exam-end-button" onClick={handleEnd}>
              End
            </button>
          </div>

          {/* Question card */}
          {currentQuestion && (
            <div className="exam-question-box">
              <div className="exam-question-text">
                <strong>Question {currentIndex + 1}:</strong>
                <br />
                {currentQuestion.text}
              </div>

              <div className="exam-options">
                {currentQuestion.choices.map((choice) => (
                  <label
                    key={choice.choiceid}
                    className="exam-option-row"
                  >
                    <input
                      type="radio"
                      name={`q-${currentQuestion.questionid}`}
                      className="exam-radio"
                      checked={
                        answers[currentQuestion.questionid] ===
                        choice.choiceid
                      }
                      onChange={() =>
                        handleChoiceSelect(choice.choiceid)
                      }
                    />
                    <div className="exam-option-box">
                      {choice.text}
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

{/* Navigation buttons under question */}
<div className="exam-nav-row">
  <button
    className="exam-end-button"
    style={{ background: "#6b7280" }}
    onClick={handlePrevious}
    disabled={currentIndex === 0}
  >
    Previous
  </button>

  <button
    className="exam-end-button"
    onClick={
      currentIndex === totalQuestions - 1
        ? handleEnd
        : handleNext
    }
  >
    {currentIndex === totalQuestions - 1 ? "Finish" : "Next"}
  </button>
</div>
</main>
      </div>
    </div>
  );
}
