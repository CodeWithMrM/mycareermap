import "./about.css";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="about-page">
      {/* ================= HERO ================= */}
      <section className="about-hero">
        <h1>About MyCareerMap</h1>
        <p>Helping learners discover their future with clarity and confidence.</p>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <section className="about-content">
        <div className="about-card">
          <h2>What is MyCareerMap?</h2>
          <p>
            MyCareerMap is a digital career guidance platform designed to help
            students explore different career paths based on their school
            subjects, interests, and strengths. The goal is to close the gap
            between education and real-world careers by giving learners clear,
            structured guidance.
          </p>
        </div>

        <div className="about-card">
          <h2>Why MyCareerMap Was Built</h2>
          <p>
            Many students struggle with choosing subjects and careers simply
            because they lack proper guidance. MyCareerMap was created to solve
            this problem by making career information simple, accessible, and
            easy to understand for everyone.
          </p>
        </div>

        <div className="about-card highlight">
          <h2>Meet the Developer</h2>
          <p>
            This project was designed and developed by <strong>Motheo Reginald Mangwale</strong>,
            a passionate Full Stack Developer focused on building meaningful
            educational technology that empowers students and improves access
            to career guidance.
          </p>
          <p className="dev-note">
            MyCareerMap is currently in <strong>Beta</strong> and is actively
            being improved with new features and enhancements.
          </p>
        </div>

        {/* ================= BACK BUTTON ================= */}
        <div className="back-wrapper">
          <button className="back-btn" onClick={() => window.history.back()}>
            ← Back
          </button>
        </div>

      </section>
    </div>
  );
};

export default About;
