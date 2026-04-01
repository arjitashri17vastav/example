"use client";

import Link from "next/link";

export default function Home() {
  const cardStyle = {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    color: "white",
    padding: "25px",
    borderRadius: "18px",
    width: "250px",
    textAlign: "center" as const,
    border: "1px solid rgba(255,255,255,0.1)",
  };

  return (
    
    <div style={{ padding: "70px 40px", color: "white" }}>
      
      {/* 🔥 HERO */}
      <h1
        style={{
          fontSize: "48px",
          fontWeight: "bold",
          marginBottom: "10px",
          background: "linear-gradient(to right, #60a5fa, #22c55e)",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        🚀 Opportunity Hub
      </h1>

      <p style={{ color: "#94a3b8", maxWidth: "600px", fontSize: "18px" }}>
        Discover hackathons, internships, coding contests and challenges — all in one place.
      </p>

      {/* 🔥 BUTTON */}
      <div style={{ marginTop: "20px" }}>
        <Link href="/contests">
          <button
            style={{
              padding: "12px 20px",
              background: "linear-gradient(to right, #2563eb, #3b82f6)",
              color: "white",
              borderRadius: "10px",
              border: "none",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Explore Now 🚀
          </button>
        </Link>
      </div>

      {/* 🔥 CARDS */}
      <div
        style={{
          display: "flex",
          gap: "25px",
          marginTop: "60px",
          flexWrap: "wrap",
        }}
      >
        {[
          { title: "🏆 Contests", link: "/contests" },
          { title: "🔥 Challenges", link: "/challenges" },
          { title: "💼 Internships", link: "/internships" },
          { title: "🚀 Hackathons", link: "/hackathons" },
        ].map((item, i) => (
          <Link key={i} href={item.link} style={{ textDecoration: "none" }}>
            <div style={cardStyle}>
              <h2>{item.title}</h2>
              <p style={{ color: "#94a3b8" }}>Explore →</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}