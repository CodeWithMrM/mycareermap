import { useState } from "react";
import { universities } from "../../data/universities";

export default function UniversityFinder() {
  const [search, setSearch] = useState("");
  const [province, setProvince] = useState("");

  const provinces = ["Gauteng", "Western Cape", "KZN", "Eastern Cape"];

  const filtered = universities.filter((u) => {
    return (
      u.name.toLowerCase().includes(search.toLowerCase()) &&
      (province ? u.province === province : true)
    );
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>University Finder</h1>

      <input
        type="text"
        placeholder="Search university..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "8px"
        }}
      />

      <select
        value={province}
        onChange={(e) => setProvince(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "8px",
          marginBottom: "20px"
        }}
      >
        <option value="">All Provinces</option>
        {provinces.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>

      {filtered.map((u, i) => (
        <div
          key={i}
          style={{
            padding: "15px",
            background: "white",
            marginBottom: "10px",
            borderRadius: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}
        >
          <h3>{u.name}</h3>
          <p>Province: {u.province}</p>
          <p>Programs: {u.programs.join(", ")}</p>
        </div>
      ))}
    </div>
  );
}
