import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="page-shell">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

        <span style={{ display: 'inline-block', fontSize: '0.76rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '8px' }}>
          ✦ Browse catalog
        </span>
        <h2 style={{ marginBottom: '32px' }}>All Products</h2>

        {products.length === 0 ? (
          <div className="glass-card" style={{ padding: '80px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px', opacity: 0.4 }}>📦</div>
            <h3 style={{ marginBottom: '8px' }}>No products available</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Check back soon for new arrivals.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', margin: '-12px' }}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;