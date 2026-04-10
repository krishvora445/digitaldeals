import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userInfo");
    navigate("/login");
    window.location.reload();
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className={`dd-nav ${scrolled ? "dd-nav--solid" : ""}`}>
      <div className="dd-nav__container">

        {/* Brand */}
        <Link className="dd-nav__brand" to="/home" onClick={closeMobile}>
          Digital<span className="dd-nav__brand-gold">Deals</span>
          <span className="dd-nav__dot"></span>
        </Link>

        {/* Search — desktop only */}
        <div className="dd-nav__search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input type="text" placeholder="Search products..." />
        </div>

        {/* Links — desktop */}
        <nav className={`dd-nav__links ${mobileOpen ? "dd-nav__links--open" : ""}`}>
          <Link to="/home" onClick={closeMobile}>Home</Link>
          <Link to="/products" onClick={closeMobile}>Products</Link>
          <Link to="/deals" onClick={closeMobile}>Deals</Link>
          <Link to="/cart" onClick={closeMobile}>Cart</Link>

          {token && userInfo ? (
            <>
              <Link to="/user" onClick={closeMobile}>{userInfo.name}</Link>
              {userInfo.role === "admin" && (
                <Link to="/admin" onClick={closeMobile}>Admin</Link>
              )}
              <button className="btn-gold btn-gold-sm" onClick={() => { handleLogout(); closeMobile(); }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={closeMobile}>Login</Link>
              <Link className="btn-gold btn-gold-sm" to="/register" onClick={closeMobile}>
                Join Now
              </Link>
            </>
          )}
        </nav>

        {/* Hamburger — mobile */}
        <button
          className={`dd-nav__burger ${mobileOpen ? "dd-nav__burger--open" : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && <div className="dd-nav__overlay" onClick={closeMobile} />}
    </header>
  );
}

export default Navbar;