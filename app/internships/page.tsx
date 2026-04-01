"use client";

import { useEffect, useState } from "react";

export default function Internships() {
  const [internships, setInternships] = useState([]);

  useEffect(() => {
    fetch("/api/internships")
      .then((res) => res.json())
      .then((data) => {
        console.log(data); // debug ke liye
        setInternships(data);
      });
  }, []);

  const cardStyle = {
    border: "1px solid #eee",
    borderRadius: "15px",
    padding: "20px",
    width: "260px",
    boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
    transition: "0.3s",
    cursor: "pointer",
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>💼 Live Internships</h1>
      <p>Real-time internships fetched from API 🚀</p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        {internships.map((internship: any) => (
          <div
            key={internship.id}
            style={cardStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <h3>{internship.name}</h3>

            <p>Type: {internship.type}</p>
            <p>Duration: {internship.duration}</p>

            <a
              href={internship.url}
              target="_blank"
              style={{
                display: "inline-block",
                marginTop: "12px",
                padding: "10px 16px",
                background: "#2563eb",
                color: "white",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "bold",
                transition: "0.3s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "#1e40af")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.background = "#2563eb")
              }
            >
              🚀 Apply
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}