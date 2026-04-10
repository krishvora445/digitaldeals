import React from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  if (!userInfo) {
    return (
      <div className="page-shell" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
          <h3>Please login first</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '440px', padding: '40px', textAlign: 'center' }}>
        {/* Avatar */}
        <div style={{
          width: 72, height: 72,
          borderRadius: '50%',
          background: 'var(--accent-subtle)',
          border: '2px solid var(--accent)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 24px',
          fontSize: '1.6rem',
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          color: 'var(--accent)',
        }}>
          {userInfo.name?.charAt(0).toUpperCase()}
        </div>

        <h2 style={{ marginBottom: '4px' }}>{userInfo.name}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '24px' }}>{userInfo.email}</p>

        <div style={{
          background: 'var(--bg-elevated)',
          borderRadius: 'var(--radius-md)',
          padding: '12px 20px',
          marginBottom: '28px',
          display: 'inline-flex', gap: '8px',
        }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Role:</span>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'capitalize' }}>{userInfo.role}</span>
        </div>

        <div>
          <button className="btn-danger" onClick={handleLogout} style={{ width: '100%', padding: '12px 28px', fontSize: '0.95rem' }}>
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;