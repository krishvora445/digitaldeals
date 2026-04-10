import React from "react";
import "./ProductCard.css";

function ProductCard({ product }) {
  if (!product) return null;

  const imageUrl = product.image?.startsWith("http")
    ? product.image
    : `http://localhost:5000/uploads/${product.image}`;

  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: imageUrl,
      qty: 1
    });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product Added To Cart");
  };

  return (
    <div className="dd-pc-col">
      <div className="dd-pc glass-card">
        <div className="dd-pc__img-wrap">
          <img src={imageUrl} alt={product.name} className="dd-pc__img" />
          <div className="dd-pc__img-gradient" />
        </div>
        <div className="dd-pc__body">
          <h4 className="dd-pc__name">{product.name}</h4>
          <div className="dd-pc__row">
            <span className="dd-pc__price">₹{product.price}</span>
            <button className="btn-gold btn-gold-sm" onClick={addToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;