import { useState } from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

const VERSION = "Beta v0.1";

const LandingPage = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="landing-container">
      {/* ================= NAVBAR ================= */}
      <header className="navbar">
        <Link to="/" className="logo">
          MyCareerMap
        </Link>

        <button className="nav-toggle" onClick={() => setOpen(!open)}>
          <span className="hamburger"></span>
        </button>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        </nav>
      </header>

      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Your Future with MyCareerMap</h1>
          <p>
            Explore career paths, match your subjects, and build your future
            with confidence — all in one smart platform.
          </p>

          <div className="hero-buttons">
            <Link to="/home" className="btn primary">Get Started</Link>
            <Link to="/about" className="btn ghost">Learn More</Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="career-card">
            <h3>Career Match</h3>
            <p>Find careers based on your subjects & interests.</p>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="about">
        <h2>About MyCareerMap</h2>
        <p>
          MyCareerMap is a digital career guidance platform designed to help
          learners make informed decisions about their future. We connect school
          subjects to real-world careers and learning pathways.
        </p>

        <div className="features">
          <div className="feature">Career Discovery</div>
          <div className="feature">Subject Matching</div>
          <div className="feature">Future Planning</div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <p>
          <Link to="/about">About</Link>
        </p>
        <p>&copy; 2025 MyCareerMap. All rights reserved.</p>
        <p className="version">{VERSION}</p>
      </footer>
    </div>
  );
};

export default LandingPage;
