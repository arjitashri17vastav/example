"use client";
import { useEffect, useState } from "react";

export default function Challenges() {
  const [challenges, setChallenges] = useState([]);

  useEffect(() => {
    fetch("/api/challenges")
      .then((res) => res.json())
      .then((data) => setChallenges(data));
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
      <h1>🔥 Coding Challenges</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px",
        }}
      >
        {challenges.map((c: any) => (
          <div
            key={c.id}
            style={cardStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <h3>{c.title}</h3>

            <p>
              Start:{" "}
              {c.start_date
                ? new Date(c.start_date).toLocaleDateString()
                : "N/A"}
            </p>

            <p>
              End:{" "}
              {c.end_date
                ? new Date(c.end_date).toLocaleDateString()
                : "N/A"}
            </p>

            <p>Platform: {c.platform}</p>

            {/* ✅ Visit Button */}
            <a
              href={c.url}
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
              🚀 Visit
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}