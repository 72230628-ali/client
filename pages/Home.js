import React, { useState, useEffect } from "react";
import "../styles/Home.css";

const highlightWords = ["Comfort", "Confidence", "Style", "Details"];

function Home() {
  const [activeWordIndex, setActiveWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWordIndex((prev) => (prev + 1) % highlightWords.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="home">
      <div className="home-hero">
        <div className="home-hero-overlay">
          <div className="hero-badge">MenStyle • Beirut</div>

          <h1 className="hero-title">
            Dress with{" "}
            <span className="hero-highlight">
              {highlightWords[activeWordIndex]}
            </span>
            .
          </h1>

          <p className="hero-text">
            Clean lines, sharp fits and everyday comfort — At MenStyle every piece is chosen to make you feel confident every day.
          </p>

          <div className="hero-actions">
            <a href="/products" className="hero-btn hero-btn-primary">
              Shop Collection
            </a>
            <a href="/about" className="hero-btn hero-btn-ghost">
              Why MenStyle?
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat-item">
              <div className="hero-stat-number">200+ styles</div>
            </div>
            <div className="hero-stat-item">
              <div className="hero-stat-number">WomenStyle soon!</div>
            </div>
            <div className="hero-stat-item">
              <div className="hero-stat-number">3 Days max delivery</div>
            </div>
          </div>
        </div>
      </div>

     {/*Cards*/}
<section className="home-section home-categories">
  <div className="home-section-header">
    <h2>Shop by category</h2>
    <p>Start with what you need most — keep it simple, keep it MenStyle.</p>
  </div>

  <div className="category-grid">

    {/* T-Shirts */}
    <div className="category-card category-tshirts">
      <div className="category-overlay">
        <h3>T-Shirts</h3>
        <p>Premium cotton pieces made for real comfort.</p>
        <a href="/products" className="category-btn">Explore</a>
      </div>
    </div>

    {/* Pants */}
    <div className="category-card category-pants">
      <div className="category-overlay">
        <h3>Pants</h3>
        <p>Fits built to match your daily movement.</p>
        <a href="/products" className="category-btn">Explore</a>
      </div>
    </div>

    {/* Shoes */}
    <div className="category-card category-shoes">
      <div className="category-overlay">
        <h3>Shoes</h3>
        <p>Finish your look with the perfect pair.</p>
        <a href="/products" className="category-btn">Explore</a>
      </div>
    </div>

  </div>
</section>


      {/* MenStyle Promise section */}
      <section className="home-section home-highlight">
        <div className="home-highlight-inner">
          <div className="home-highlight-text">
            <div className="highlight-badge">The MenStyle Promise</div>
            <h2>Simple choices. Strong identity.</h2>
            <p>
              MenStyle is not about having a huge closet. It is about a few
              strong pieces that make you feel ready — for university, work or
              a late night out.
            </p>

            <ul className="highlight-list">
              <li>✔ Carefully picked colors and fits of the last trends.</li>
              <li>✔ Fabrics chosen for best quality and comfort.</li>
              <li>✔ 3 days max delivery to your door.</li>
            </ul>

            <a href="/products" className="hero-btn hero-btn-primary">
              Build your first MenStyle look
            </a>
          </div>

          <div className="home-highlight-grid">
            <div className="highlight-card">
              <div className="highlight-label">Comfort</div>
              <h3>All-day wear</h3>
              <p>Designed in a way that let you fell you wear nothing.</p>
            </div>

            <div className="highlight-card">
              <span className="highlight-label">Quality</span>
              <h3>Chosen fabrics</h3>
              <p>Working with reliable Turkish fabrics for a better feel.</p>
            </div>

            <div className="highlight-card">
              <div className="highlight-label">Delivery</div>
              <h3>3-4 days max</h3>
              <p>Your look, at your door, fast — no long waiting.</p>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
export default Home;