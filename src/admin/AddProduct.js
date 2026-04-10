import React, { useState } from "react";
import axios from "axios";

function AddProduct() {
  const [form, setForm] = useState({ name: "", price: "", description: "", category: "", isDeal: false });
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("price", form.price);
    formData.append("description", form.description);
    formData.append("category", form.category);
    formData.append("isDeal", form.isDeal);
    if (image) formData.append("image", image);

    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/api/products", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      });
      setMessage("✅ Product added successfully!");
      setForm({ name: "", price: "", description: "", category: "", isDeal: false });
      setImage(null);
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.message || "Failed to add product"));
    }
  };

  return (
    <div>
      <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 'var(--space-lg)' }}>
        Add New Product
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

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>
            Product Name
          </label>
          <input
            name="name"
            placeholder="e.g. Premium Wireless Headphones"
            className="input-obsidian"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>
            Price (₹)
          </label>
          <input
            name="price"
            type="number"
            placeholder="0"
            className="input-obsidian"
            value={form.price}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>
            Description
          </label>
          <textarea
            name="description"
            placeholder="Describe the product..."
            className="input-obsidian"
            value={form.description}
            onChange={handleChange}
            style={{ minHeight: 100, resize: 'vertical' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>
            Category
          </label>
          <input
            name="category"
            placeholder="e.g. Electronics"
            className="input-obsidian"
            value={form.category}
            onChange={handleChange}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>
            Product Image
          </label>
          <div style={{
            border: '1px dashed var(--glass-border-hover)',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--space-lg)',
            textAlign: 'center',
            background: 'var(--bg-elevated)',
            cursor: 'pointer',
            position: 'relative'
          }}>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              style={{
                position: 'absolute',
                inset: 0,
                opacity: 0,
                cursor: 'pointer'
              }}
            />
            <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              {image ? (
                <span style={{ color: 'var(--accent)' }}>📎 {image.name}</span>
              ) : (
                <>📁 Click or drag to upload image</>
              )}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
          <input
            type="checkbox"
            name="isDeal"
            checked={form.isDeal}
            onChange={handleChange}
            id="isDeal"
            style={{
              accentColor: 'var(--accent)',
              width: 18,
              height: 18,
              cursor: 'pointer'
            }}
          />
          <label htmlFor="isDeal" style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', cursor: 'pointer' }}>
            Mark as Deal
          </label>
        </div>

        <button className="btn-gold" type="submit" style={{ marginTop: 'var(--space-sm)' }}>
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
