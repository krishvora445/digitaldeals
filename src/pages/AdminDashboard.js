import React, { useState } from "react";
import AddProduct from "../admin/AddProduct";
import ManageProducts from "../admin/ManageProducts";

function AdminDashboard() {
  const [tab, setTab] = useState("manage");

  const tabStyle = (active) => ({
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    fontSize: '0.92rem',
    padding: '10px 22px',
    borderRadius: 'var(--radius-sm)',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    background: active ? 'var(--accent)' : 'transparent',
    color: active ? 'var(--text-inverse)' : 'var(--text-secondary)',
  });

  return (
    <div className="page-shell">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <span style={{ display: 'inline-block', fontSize: '0.76rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '8px' }}>
          ✦ Administration
        </span>
        <h2 style={{ marginBottom: '24px' }}>Admin Dashboard</h2>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px' }}>
          <button style={tabStyle(tab === "manage")} onClick={() => setTab("manage")}>Manage Products</button>
          <button style={tabStyle(tab === "add")} onClick={() => setTab("add")}>Add Product</button>
        </div>

        {/* Content */}
        <div className="glass-card" style={{ padding: '32px' }}>
          {tab === "add" && <AddProduct />}
          {tab === "manage" && <ManageProducts />}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;