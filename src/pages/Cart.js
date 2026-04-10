import React, { useState, useEffect } from "react";

function Cart() {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const removeItem = (id) => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const handleBuyNow = () => {
    if (cart.length === 0) {
      setMessage("Cart is empty");
      return;
    }
    setMessage("Order Placed Successfully!");
    localStorage.removeItem("cart");
    setCart([]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="page-shell">
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <span className="dd-eyebrow" style={{ display: 'inline-block', fontSize: '0.76rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '8px' }}>
          ✦ Shopping
        </span>
        <h2 style={{ marginBottom: '32px' }}>Your Cart</h2>

        {message && (
          <div className="alert-obsidian alert-success" style={{ marginBottom: '20px' }}>
            {message}
          </div>
        )}

        {cart.length === 0 ? (
          <div className="glass-card" style={{ padding: '80px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px', opacity: 0.4 }}>🛒</div>
            <h3 style={{ marginBottom: '8px' }}>Your cart is empty</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Browse our collection and add items you love.</p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {cart.map((item, index) => (
                <div
                  key={item.id + '-' + index}
                  className="glass-card"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '20px',
                    padding: '16px 24px',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: 'var(--radius-sm)',
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>{item.name}</h4>
                    <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                      ₹{item.price}
                    </span>
                  </div>
                  <button className="btn-danger" onClick={() => removeItem(item.id)}>
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div
              className="glass-card"
              style={{
                marginTop: '20px',
                padding: '24px 32px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px',
              }}
            >
              <div>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Total</span>
                <h3 style={{ margin: 0 }}>₹{total.toLocaleString()}</h3>
              </div>
              <button className="btn-gold" onClick={handleBuyNow}>Buy Now</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;