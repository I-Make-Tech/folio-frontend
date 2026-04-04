"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter();

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:8080/portfolio/generate", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    console.log(data);

    // 🔥 SAVE + REDIRECT
    localStorage.setItem("portfolio", JSON.stringify(data));
    router.push("/edit");
  };

  return (
    <div>
      <h1>Upload Resume</h1>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <button onClick={handleUpload}>
        Generate Portfolio
      </button>
    </div>
  );
}