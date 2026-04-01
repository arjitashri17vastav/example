import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default async function HackathonsPage() {
  const hackathons = await prisma.hackathon.findMany();

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>🚀 Hackathons</h1>
      {hackathons.length === 0 && <p style={{ textAlign: "center", fontStyle: "italic" }}>No hackathons found.</p>}
      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {hackathons.map(h => (
          <div key={h.id} style={{ padding: "15px", border: "1px solid #ddd", borderRadius: "8px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
            <h3>{h.name}</h3>
            <p>Platform: {h.platform}</p>
            <p>Date: {new Date(h.date).toDateString()}</p>
            <a href={h.link} target="_blank" rel="noopener noreferrer">Visit</a>
          </div>
        ))}
      </div>
    </div>
  );
}