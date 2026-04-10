import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="dd-ft">
      <div className="dd-ft__glow" />

      <div className="dd-ft__inner">
        {/* Brand column */}
        <div className="dd-ft__brand-col">
          <h2 className="dd-ft__brand">
            Digital<span style={{ color: 'var(--accent)' }}>Deals</span>
          </h2>
          <p className="dd-ft__desc">
            Redefining the digital shopping experience with curated premium
            tech deals and peerless customer service.
          </p>
          <div className="dd-ft__socials">
            <a href="#" aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>

        {/* Nav */}
        <div className="dd-ft__col">
          <h5 className="dd-ft__col-title">Navigation</h5>
          <ul className="dd-ft__list">
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/deals">Deals</Link></li>
            <li><Link to="/cart">Cart</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div className="dd-ft__col">
          <h5 className="dd-ft__col-title">Support</h5>
          <ul className="dd-ft__list">
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/support">Help Center</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="dd-ft__col">
          <h5 className="dd-ft__col-title">Newsletter</h5>
          <p className="dd-ft__news-desc">
            Stay ahead with the latest premium tech releases and exclusive deals.
          </p>
          <div className="dd-ft__news-box">
            <input type="email" placeholder="your@email.com" />
            <button>Join</button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="dd-ft__bottom">
        <p>© 2026 DigitalDeals. Crafted for excellence.</p>
      </div>
    </footer>
  );
}

export default Footer;