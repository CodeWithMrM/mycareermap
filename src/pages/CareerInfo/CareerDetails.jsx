import { useParams } from "react-router-dom";
import { careers } from "../../data/career";
import "./CareerDetails.css";

export default function CareerDetails() {
  const { careerId } = useParams();
  const career = careers[careerId];

  if (!career) return <p className="not-found">Career not found.</p>;

  // Defensive defaults
  const subjects = career.subjects || [];
  const skills = career.skills || [];
  const universities = career.universities || [];
  const salary = career.salary || {};
  const jobMarket = career.jobMarketSA || {};

  return (
    <div className="career-details-container">
      <h1 className="career-title">{career.title || "N/A"}</h1>
      <p className="career-field"><strong>Field:</strong> {career.field || "N/A"}</p>
      <p className="career-description">{career.description || "No description available."}</p>

      <div className="career-info-cards">
        <div className="card">
          <h3>Subjects</h3>
          <p>{subjects.length > 0 ? subjects.join(", ") : "N/A"}</p>
        </div>

        <div className="card">
          <h3>Skills</h3>
          <p>{skills.length > 0 ? skills.join(", ") : "N/A"}</p>
        </div>

        <div className="card">
          <h3>Salary</h3>
          <p>
            <strong>Salary:</strong>{" "}
            R{salary.entry?.toLocaleString() || "N/A"} - 
            R{salary.senior?.toLocaleString() || "N/A"}
          </p>
        </div>

        <div className="card">
          <h3>Universities</h3>
          <p>{universities.length > 0 ? universities.join(", ") : "N/A"}</p>
        </div>

        <div className="card">
          <h3>Job Market Stats</h3>
          <p>Demand: {jobMarket?.demand || "N/A"}</p>
          <p>Growth: {jobMarket?.growth || "N/A"}</p>
        </div>
        <div className="back-wrapper">
          <button className="back-btn" onClick={() => window.history.back()}>
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
}
