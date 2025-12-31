import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/Layout.css";

 function Navbar({ cartCount }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

 
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">M</span>
          <span className="logo-text">MenStyle</span>
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          ☰
        </button>

        <ul className={`navbar-links ${isOpen ? "navbar-links-open" : ""}`}>
  <li>
    <Link to="/" className="nav-link">Home</Link>
  </li>
  <li>
    <Link to="/products" className="nav-link">Products</Link>
  </li>
  <li>
    <Link to="/about" className="nav-link">About</Link>
  </li>
  <li>
    <Link to="/contact" className="nav-link">Contact</Link>
  </li>

  {/* ⭐ Login as special button */}
  <li>
    <Link to="/login" className="nav-login-btn">
      Login
    </Link>
  </li>

  {/* 🛒 Cart as a round shape icon */}
  <li>
    <Link
      to="/cart"
      className="nav-link nav-cart-link"
      aria-label="Cart"
      title="Cart"
    >
      <span className="cart-circle">🛒</span>
      {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
    </Link>
  </li>
</ul>

      </div>
    </nav>
  );
}
export default Navbar;