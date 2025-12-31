import React from "react";
import "../styles/About.css";

function About() {
  return (
    <section className="about">
      <div className="about-hero">
        <div className="about-hero-overlay">
          <h1>About MenStyle</h1>
          <p>Style is the silent language of confidence.</p>
        </div>
      </div>

      {/* Quote */}
      <div className="about-quote">
        <p className="about-quote-text">
       "Style is the way to say who are you without having to speak."
        </p>
        <p className="about-quote-author">— Rachel Zoe</p>
      </div>

      {/* cards section */}
      <div className="about-cards-section">
        <h2 className="about-cards-title">Why MenStyle?</h2>
        <p className="about-cards-subtitle">
          Sharp looks. Strong identity. MenStyle.
        </p>

        <div className="about-card-grid">
          {/* Card 1 – Comfort */}
          <div className="about-card">
            <div className="icon-shape">
              <span className="icon-emoji">😴</span>
            </div>

            <div className="about-card-content">
              <h3>Comfort</h3>
              <p>Designed for comfort. Built for confidence.</p>
              <p className="about-card-tagline">
                MenStyle — because comfort matters every day.
              </p>
            </div>
          </div>

          {/* Card 2 – Stylish */}
          <div className="about-card">
            <div className="icon-shape">
              <span className="icon-emoji">👔</span>
            </div>

            <div className="about-card-content">
              <h3>Stylish</h3>
              <p>MenStyle — because first impressions always matter.</p>
              <p className="about-card-tagline">
                MenStyle — because modern fashion is for you.
              </p>
            </div>
          </div>

          {/* Card 3 – Best Fabrics */}
          <div className="about-card">
            <div className="icon-shape">
              <span className="icon-emoji">🧵</span>
            </div>

            <div className="about-card-content">
              <h3>Best Fabrics</h3>
              <p>MenStyle uses top fabrics from Turkey for premium comfort.</p>
              <p className="about-card-tagline">
                MenStyle — because quality starts with the fabric.
              </p>
            </div>
          </div>

          {/* Card 4 – Fast Delivery */}
          <div className="about-card">
            <div className="icon-shape">
              <span className="icon-emoji">🚚</span>
            </div>

            <div className="about-card-content">
              <h3>Fast Delivery</h3>
              <p>Your order reaches your door within 3 days, always on time.</p>
              <p className="about-card-tagline">
                MenStyle — speed, reliability and trust.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default  About;