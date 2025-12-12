import { useState } from "react";
import { Link } from "react-router-dom";
import { careers } from "../../data/career";
import "./Home.css";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterField, setFilterField] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);

  const careerList = Object.values(careers)
    .filter((career) =>
      career.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((career) => filterField === "all" || career.field === filterField);

  const fields = [...new Set(Object.values(careers).map((c) => c.field))];

  return (
    <div className="home-wrapper">
      {/* ================= NAVBAR ================= */}
      <header className="home-navbar">
        <Link to="/" className="home-logo-text">
          MyCareerMap
        </Link>

        <button
          className="home-burger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`home-nav-links ${menuOpen ? "open" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
        </nav>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <div className="home-container">
        

        <h1 className="home-title">Explore Careers in South Africa</h1>

        {/* ================= SEARCH & FILTER ================= */}
        <div className="search-filter">
          <input
            type="text"
            placeholder="Search careers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={filterField}
            onChange={(e) => setFilterField(e.target.value)}
          >
            <option value="all">All Fields</option>
            {fields.map((field) => (
              <option key={field} value={field}>
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* ================= CAREER GRID ================= */}
        <div className="career-grid">
          {careerList.map((career) => (
            <Link
              to={`/career/${career.title.toLowerCase().replace(/ /g, "-")}`}
              key={career.title}
              className="career-card"
            >
              <h2>{career.title}</h2>
              <p className="career-field">{career.field}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
