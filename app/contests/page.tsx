"use client";

import { useEffect, useState } from "react";

export default function Contests() {
  const [contests, setContests] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/contest")
      .then((res) => res.json())
      .then((data: any) => {
        setContests(Array.isArray(data) ? data : []);
      })
      .catch(() => setContests([]));
  }, []);

  const cardStyle = {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    color: "white",
    padding: "20px",
    borderRadius: "15px",
    width: "260px",
    border: "1px solid rgba(255,255,255,0.1)",
    transition: "0.3s",
  };

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h1>🏆 Upcoming Coding Contests</h1>

      {/* 🔍 SEARCH BAR */}
      <input
        type="text"
        placeholder="Search by platform (Codeforces, LeetCode...)"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginTop: "20px",
          borderRadius: "8px",
          border: "none",
          outline: "none",
        }}
      />

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        {contests
          .filter((contest: any) =>
            contest.site
              ?.toLowerCase()
              .includes(search.toLowerCase())
          )
          .map((contest: any, i: number) => (
            <div
              key={i}
              style={cardStyle}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <h3>{contest.site}</h3>

              <p style={{ fontSize: "14px", color: "#94a3b8" }}>
                {contest.name}
              </p>

              <p>
                📅 Start:{" "}
                {contest.start_time
                  ? new Date(contest.start_time).toLocaleString()
                  : "N/A"}
              </p>

              <p>
                ⏳ End:{" "}
                {contest.end_time
                  ? new Date(contest.end_time).toLocaleString()
                  : "N/A"}
              </p>

              <a
                href={contest.url}
                target="_blank"
                style={{
                  display: "inline-block",
                  marginTop: "10px",
                  padding: "8px 12px",
                  background: "#22c55e",
                  color: "white",
                  borderRadius: "6px",
                  textDecoration: "none",
                  fontWeight: "bold",
                }}
              >
                🚀 Visit
              </a>
            </div>
          ))}
      </div>
    </div>
  );
}