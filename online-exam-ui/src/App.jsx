/*
    Team: SWE4724 Capstone Project - Fall 2025
    Owner: Preethi Chandrashekar
    Client/Mentor: Prof. Yan Huang
    Description: The app.jsx file defines the routes the React ui will use for call the Django API
*/
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import DashboardPage from "./pages/DashboardPage";
import ExamPage from "./pages/ExamPage";
import "./styles.css";

function App() {
  return (
	<div className="app-root">
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot" element={<ForgotPasswordPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
			{/* 👇 route for the exam page */}
		 <Route path="/exam/:examid" element={<ExamPage />} />
		</Routes>
      </BrowserRouter>
    </AuthProvider>
	</div> 
  );
}

export default App;
