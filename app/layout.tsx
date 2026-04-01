"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("user");
    if (data) setUser(JSON.parse(data));
  }, []);

  const linkStyle = {
    color: "#d1d5db",
    textDecoration: "none",
    fontWeight: "500",
    padding: "6px 12px",
    borderRadius: "6px",
    transition: "0.3s",
  };

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Poppins, sans-serif",
          background: "linear-gradient(135deg, #0f172a, #020617)",
        }}
      >
        {/* 🔥 NAVBAR */}
        <nav
        
          style={{
            padding: "15px 40px",
            background: "#020617",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* LOGO */}
          <h2 style={{ color: "#f9fafb", fontWeight: "600" }}>
            🚀 Opportunity Hub
          </h2>

          {/* NAV LINKS */}
          <div style={{ display: "flex", gap: "18px", alignItems: "center" }}>
            <Link href="/" style={linkStyle}>Home</Link>
            <Link href="/contests" style={linkStyle}>Contests</Link>
            <Link href="/challenges" style={linkStyle}>Challenges</Link>
            <Link href="/internships" style={linkStyle}>Internships</Link>
            <Link href="/hackathons" style={linkStyle}>Hackathons</Link>

            {/* 🔐 USER SECTION */}
            {user ? (
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <span style={{ color: "#22c55e", fontSize: "14px" }}>
                  Hi, {user.name}
                </span>

                <button
                  onClick={() => {
                    localStorage.removeItem("user");
                    location.reload();
                  }}
                  style={{
                    background: "#ef4444",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link href="/login" style={{ ...linkStyle, color: "#22c55e" }}>
                Login
              </Link>
            )}
          </div>
        </nav>

        {/* MAIN CONTENT */}
        <main>{children}</main>

        {/* FOOTER */}
        <footer
          style={{
            textAlign: "center",
            padding: "20px",
            color: "#94a3b8",
            marginTop: "40px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          © 2026 Opportunity Hub | Built with ❤️ by You
        </footer>
      </body>
    </html>
  );
}