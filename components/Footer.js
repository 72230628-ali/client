import React from "react";
import "../styles/Layout.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer-main">
        © {year} <span className="footer-brand">MenStyle</span> — All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;
