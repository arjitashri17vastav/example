import Link from "next/link";

export default function Navbar() {
  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
  };

  return (
    <div
      style={{
        background: "#1e3a8a",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ color: "white" }}>🚀 Opportunity Hub</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link href="/" style={linkStyle}>Home</Link>
        <Link href="/contests" style={linkStyle}>Contests</Link>
        <Link href="/challenges" style={linkStyle}>Challenges</Link>
        <Link href="/internships" style={linkStyle}>Internships</Link>
        <Link href="/hackathons" style={linkStyle}>Hackathons</Link>
      </div>
    </div>
  );
}