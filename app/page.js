"use client";
import { useEffect, useState } from "react";
import SearchLocation from "./components/SearchLocation";

export default function Home() {
  const [location, setLocation] = useState(null);

  useEffect(() => {
    if (!location) return;

    console.log("New location:", location);

    // اینجا درخواست Weather API را انجام می‌دهیم
  }, [location]);
  return (
    <div className="relative isolate  min-h-dvh text-white">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="fixed inset-0 -z-10 h-full w-full object-cover"
      >
        <source src="/backgrounds/snowy.mp4" type="video/mp4" />
      </video>

      <div className="fixed inset-0 -z-10 bg-slate-950/70" />
      <main className="min-h-dvh bg-slate-950/25 px-5 py-6 md:px-10 lg:px-16">
        {/* Header */}
        <SearchLocation onLocationChange={setLocation} />
      </main>
    </div>
  );
}
