import React, { useState, useEffect } from "react";
import axios from "axios";

function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage("✅ Product deleted");
      fetchProducts();
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.message || "Delete failed"));
    }
  };

  return (
    <div>
      <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 'var(--space-lg)' }}>
        Manage Products
      </h3>

      {message && (
        <div
          className="alert-obsidian"
          style={{
            marginBottom: 'var(--space-lg)',
            background: message.startsWith('✅') ? 'rgba(52, 211, 153, 0.1)' : 'rgba(232, 64, 87, 0.1)',
            border: `1px solid ${message.startsWith('✅') ? 'rgba(52, 211, 153, 0.2)' : 'rgba(232, 64, 87, 0.2)'}`,
            color: message.startsWith('✅') ? 'var(--success)' : '#f87171'
          }}
        >
          {message}
        </div>
      )}

      {products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 'var(--space-xl)', color: 'var(--text-secondary)' }}>
          <div style={{ fontSize: '2rem', marginBottom: 'var(--space-sm)', opacity: 0.4 }}>📦</div>
          <p>No products found</p>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'separate',
            borderSpacing: '0 8px',
          }}>
            <thead>
              <tr>
                {['Image', 'Name', 'Price', 'Category', 'Deal?', 'Action'].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: 'var(--space-sm) var(--space-md)',
                      textAlign: 'left',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                      borderBottom: '1px solid var(--glass-border)',
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr
                  key={p.id}
                  style={{
                    background: 'var(--bg-elevated)',
                    borderRadius: 'var(--radius-sm)',
                    transition: 'background 0.2s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-card)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'var(--bg-elevated)'}
                >
                  <td style={{ padding: 'var(--space-md)', borderRadius: 'var(--radius-sm) 0 0 var(--radius-sm)' }}>
                    <img
                      src={p.image?.startsWith("http") ? p.image : `http://localhost:5000/uploads/${p.image}`}
                      alt={p.name}
                      style={{ width: 52, height: 52, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                    />
                  </td>
                  <td style={{ padding: 'var(--space-md)', fontWeight: 500 }}>{p.name}</td>
                  <td style={{ padding: 'var(--space-md)', color: 'var(--accent)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                    ₹{p.price}
                  </td>
                  <td style={{ padding: 'var(--space-md)', color: 'var(--text-secondary)' }}>{p.category}</td>
                  <td style={{ padding: 'var(--space-md)' }}>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '100px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      background: p.isDeal ? 'rgba(52, 211, 153, 0.1)' : 'rgba(255,255,255,0.04)',
                      color: p.isDeal ? 'var(--success)' : 'var(--text-muted)',
                      border: `1px solid ${p.isDeal ? 'rgba(52, 211, 153, 0.2)' : 'var(--glass-border)'}`,
                    }}>
                      {p.isDeal ? "Yes" : "No"}
                    </span>
                  </td>
                  <td style={{ padding: 'var(--space-md)', borderRadius: '0 var(--radius-sm) var(--radius-sm) 0' }}>
                    <button className="btn-danger" onClick={() => handleDelete(p.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ManageProducts;
