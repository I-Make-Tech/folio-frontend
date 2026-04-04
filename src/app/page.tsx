"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div style={{ padding: "4rem", textAlign: "center" }}>
      <h1>Folio</h1>
      <p>Turn your resume into a portfolio in seconds</p>

      <button
        onClick={() => router.push("/upload")}
        style={{
          marginTop: "2rem",
          padding: "10px 20px",
          fontSize: "16px",
        }}
      >
        Generate Portfolio
      </button>
    </div>
  );
}