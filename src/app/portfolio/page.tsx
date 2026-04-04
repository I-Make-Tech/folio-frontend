"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Education from "@/components/Education";
import Projects from "../projects/page";
import Contact from "../contact/page";

export default function PortfolioPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("portfolio");
    const resumeUrl = localStorage.getItem("resumeUrl");

    if (stored) {
      const parsed = JSON.parse(stored);

      // ✅ attach CV safely
      if (parsed?.user) {
        parsed.user.cv = resumeUrl;
      }

      setData(parsed);
    }
  }, []);

  // ✅ guard render
  if (!data) return <p>Loading...</p>;

  return (
    <main>
      <Hero user={data.user} about={data.about} />
      <Work work={data.work} />
      <Education education={data.education} />
      <Projects projects={data.projects} />
      <Contact user={data.user} />
    </main>
  );
}