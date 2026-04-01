// app/contests/list/page.tsx
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default async function ContestsList() {
  const contests = await prisma.contest.findMany();

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>🏆 Contests</h1>

      {contests.length === 0 && <p style={{ textAlign: "center", fontStyle: "italic" }}>No contests found.</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
        {contests.map((c) => (
          <div
            key={c.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              width: "250px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              backgroundColor: "#fff",
            }}
          >
            <h3>{c.title}</h3>
            <p>Organizer: {c.organizer}</p>
            <p>Start: {new Date(c.startDate).toDateString()}</p>
            <p>End: {new Date(c.endDate).toDateString()}</p>
            <a href={c.link} target="_blank" rel="noopener noreferrer">Visit</a>
          </div>
        ))}
      </div>
    </div>
  );
}