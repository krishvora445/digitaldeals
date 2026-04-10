import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function Deals() {
  const [deals, setDeals] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products/deals")
      .then((res) => setDeals(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="page-shell">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

        <span style={{ display: 'inline-block', fontSize: '0.76rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '8px' }}>
          ✦ Limited time offers
        </span>
        <h2 style={{ marginBottom: '24px' }}>Hot Deals</h2>

        {/* Flash banner */}
        <div style={{
          background: 'var(--accent-subtle)',
          border: '1px solid rgba(232, 168, 56, 0.15)',
          borderRadius: 'var(--radius-md)',
          padding: '14px 20px',
          marginBottom: '32px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <span style={{ fontSize: '1.2rem' }}>🔥</span>
          <span style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.9rem' }}>
            Flash Sale — Prices drop at midnight. Grab yours before they're gone!
          </span>
        </div>

        {deals.length === 0 ? (
          <div className="glass-card" style={{ padding: '80px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px', opacity: 0.4 }}>🏷️</div>
            <h3 style={{ marginBottom: '8px' }}>No deals right now</h3>
            <p style={{ color: 'var(--text-secondary)' }}>New deals drop every week. Stay tuned!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', margin: '-12px' }}>
            {deals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Deals;