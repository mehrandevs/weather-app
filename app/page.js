"use client";
import { useEffect, useState } from "react";
import SearchLocation from "./components/SearchLocation";
import Weather from "./components/Weather";
import GetWeatherBackground from "./components/ui/GetWeatherBackground";

export default function Home() {
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  return (
    <div className="relative isolate  min-h-dvh text-white">
      <GetWeatherBackground weather={weather} />

      <div className="fixed inset-0 -z-10 bg-slate-950/85" />
      <main className="min-h-dvh bg-slate-950/25 px-5 py-6 md:px-10 lg:px-16">
        {/* Header */}
        <SearchLocation onLocationChange={setLocation} />
        <Weather location={location} onWeatherChange={setWeather} />
      </main>
    </div>
  );
}
