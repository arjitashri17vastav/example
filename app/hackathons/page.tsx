"use client";

import { useEffect, useState } from "react";

export default function Hackathons() {
  const [hackathons, setHackathons] = useState([]);

  useEffect(() => {
    fetch("/api/hackathons")
      .then((res) => res.json())
      .then((data) => setHackathons(data));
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
      <h1>🚀 Hackathons</h1>
      <p>Participate in exciting hackathons!</p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        {hackathons.map((h: any) => (
          <div
            key={h.id}
            style={cardStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <h3>{h.name}</h3>

            <p>
              Date:{" "}
              {h.date
                ? new Date(h.date).toLocaleDateString()
                : "N/A"}
            </p>

            <p>Platform: {h.platform}</p>

            <a
              href={h.url}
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
              }}
            >
              🚀 Participate
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}