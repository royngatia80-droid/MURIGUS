import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { Logo } from "../components/Logo";
import { HealthBadge } from "../components/HealthBadge";

export function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <Logo size={32} />
        <div className="dashboard-header__actions">
          <HealthBadge />
          <button type="button" className="btn-secondary" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </header>
      <main className="dashboard-content">
        <div className="dashboard-card">
          <h1>Welcome{user?.full_name ? `, ${user.full_name}` : ""}!</h1>
          <p>You&apos;re signed in to MURIGUS.</p>
          <dl className="dashboard-meta">
            <dt>Email</dt>
            <dd>{user?.email}</dd>
            <dt>Member since</dt>
            <dd>{user ? new Date(user.date_joined).toLocaleDateString() : "—"}</dd>
          </dl>
        </div>
      </main>
    </div>
  );
}
