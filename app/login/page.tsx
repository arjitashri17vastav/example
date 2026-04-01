"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    if (!name || !email) {
      return alert("Please fill all fields");
    }

    const user = { name, email };

    localStorage.setItem("user", JSON.stringify(user));

    router.push("/");
  };

  return (
    <div style={{ padding: "50px", color: "white" }}>
      <h1>🔐 Login</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "8px",
          marginTop: "20px",
          display: "block",
        }}
      />

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "8px",
          marginTop: "15px",
          display: "block",
        }}
      />

      <button
        onClick={handleLogin}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#22c55e",
          border: "none",
          borderRadius: "8px",
          color: "white",
        }}
      >
        Login
      </button>
    </div>
  );
}