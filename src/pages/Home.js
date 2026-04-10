import React from "react";
import "./Home.css";

import heroImg from "../assets/img/hero.png";
import laptopImg from "../assets/img/laptop.png";
import headphonesImg from "../assets/img/headphones.png";
import smartphoneImg from "../assets/img/smartphone.png";

function Home() {
  return (
    <div className="dd-home">

      {/* ====== HERO ====== */}
      <section className="dd-hero">
        {/* <div className="dd-hero__bg" style={{ backgroundImage: `url(${heroImg})` }} /> */}
        {/* <div className="dd-hero__overlay" /> */}

        <div className="dd-hero__content">
          <span className="dd-hero__badge">✦ Premium Tech Marketplace</span>
          <h1 className="dd-hero__title">
            Unlock the<br />
            <span className="dd-hero__accent">Future</span> of Technology
          </h1>
          <p className="dd-hero__sub">
            Discover curated premium digital deals that redefine excellence.
            From professional gear to lifestyle gadgets — handpicked for the discerning buyer.
          </p>
          <div className="dd-hero__actions">
            <button className="btn-gold">Explore Collection</button>
            <button className="btn-ghost">Watch Demo</button>
          </div>
        </div>

        <div className="dd-hero__scroll">
          <div className="dd-hero__scroll-line" />
        </div>
      </section>

      {/* ====== STATS ====== */}
      <section className="dd-section">
        <div className="dd-section__wrap">
          <div className="dd-stats">
            <div className="dd-stat glass-card">
              <span className="dd-stat__num">50k+</span>
              <span className="dd-stat__label">Happy Customers</span>
            </div>
            <div className="dd-stat glass-card">
              <span className="dd-stat__num">10k+</span>
              <span className="dd-stat__label">Premium Products</span>
            </div>
            <div className="dd-stat glass-card">
              <span className="dd-stat__num">24/7</span>
              <span className="dd-stat__label">Expert Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* ====== FEATURED ====== */}
      <section className="dd-section">
        <div className="dd-section__wrap">
          <span className="dd-eyebrow">✦ Handpicked for you</span>
          <h2 className="dd-section__title">Featured Collection</h2>

          <div className="dd-featured">
            {/* Card 1 — Large */}
            <div className="dd-fcard dd-fcard--lg glass-card">
              <div className="dd-fcard__img-wrap">
                <img src={laptopImg} alt="Pro Edition Laptop" />
                <span className="dd-fcard__badge">Top Rated</span>
              </div>
              <div className="dd-fcard__body">
                <h3>Pro Edition Laptop</h3>
                <p>Next-gen performance for creators and professionals.</p>
                <div className="dd-fcard__foot">
                  <span className="dd-fcard__price">₹89,990</span>
                  <button className="btn-gold btn-gold-sm">Add to Cart</button>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="dd-fcard glass-card">
              <div className="dd-fcard__img-wrap">
                <img src={headphonesImg} alt="Sonic Studio Pro" />
                <span className="dd-fcard__badge">Best Seller</span>
              </div>
              <div className="dd-fcard__body">
                <h3>Sonic Studio Pro</h3>
                <p>Immersive audio with active noise cancellation.</p>
                <div className="dd-fcard__foot">
                  <span className="dd-fcard__price">₹14,499</span>
                  <button className="btn-gold btn-gold-sm">Add to Cart</button>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="dd-fcard glass-card">
              <div className="dd-fcard__img-wrap">
                <img src={smartphoneImg} alt="Titanium X Phone" />
                <span className="dd-fcard__badge">New Arrival</span>
              </div>
              <div className="dd-fcard__body">
                <h3>Titanium X Phone</h3>
                <p>Sleek design with triple camera revolution.</p>
                <div className="dd-fcard__foot">
                  <span className="dd-fcard__price">₹64,999</span>
                  <button className="btn-gold btn-gold-sm">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== WHY US ====== */}
      <section className="dd-section">
        <div className="dd-section__wrap">
          <span className="dd-eyebrow">✦ Why choose us</span>
          <h2 className="dd-section__title">Built Different</h2>

          <div className="dd-why">
            <div className="dd-why__card glass-card">
              <div className="dd-why__icon">🔒</div>
              <h4>Secure Payments</h4>
              <p>End-to-end encrypted transactions with buyer protection on every order.</p>
            </div>
            <div className="dd-why__card glass-card">
              <div className="dd-why__icon">⚡</div>
              <h4>Lightning Delivery</h4>
              <p>Same-day dispatch on orders placed before 2 PM. Track in real-time.</p>
            </div>
            <div className="dd-why__card glass-card">
              <div className="dd-why__icon">✦</div>
              <h4>Curated Quality</h4>
              <p>Every product hand-tested by our team before it hits the marketplace.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;