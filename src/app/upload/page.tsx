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

    // 🔥 store portfolio
    localStorage.setItem("portfolio", JSON.stringify(data));

    // 🔥 store resume file
    const resumeUrl = URL.createObjectURL(file);
    localStorage.setItem("resumeUrl", resumeUrl);

    router.push("/portfolio");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-2xl font-bold">Upload Resume</h1>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <button
        onClick={handleUpload}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Generate Portfolio
      </button>
    </div>
  );
}