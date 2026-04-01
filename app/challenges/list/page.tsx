// app/challenges/list/page.tsx
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default async function ChallengesList() {
  const challenges = await prisma.challenge.findMany();

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>🛠 Challenges</h1>

      {challenges.length === 0 && <p style={{ textAlign: "center", fontStyle: "italic" }}>No challenges found.</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
        {challenges.map((ch) => (
          <div
            key={ch.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              width: "250px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              backgroundColor: "#fff",
            }}
          >
            <h3>{ch.title}</h3>
            <p>Organizer: {ch.organizer}</p>
            <p>Start: {new Date(ch.startDate).toDateString()}</p>
            <p>End: {new Date(ch.endDate).toDateString()}</p>
            <a href={ch.link} target="_blank" rel="noopener noreferrer">Visit</a>
          </div>
        ))}
      </div>
    </div>
  );
}