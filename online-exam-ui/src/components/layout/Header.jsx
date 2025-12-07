import { useAuth } from "../../context/AuthContext";

export default function Header() {
  const { user, logout } = useAuth();

  const displayName = user?.name || "Guest";

  return (
    <header className="header">
      <div className="header-title">Online Exam System</div>
      <div className="header-user">
        <span className="header-user-label">Username</span>
        <span>{displayName}</span>
        {user && (
          <button className="btn-outline" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
}
