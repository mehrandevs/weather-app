import React from "react";
import { FiThermometer, FiWind, FiDroplet } from "react-icons/fi";

const HourlyForecastLoading = () => {
  return (
    <section className="rounded-2xl border border-white/10 bg-slate-950/45 p-5 backdrop-blur-md md:p-7 animate-pulse">
      {/* Tabs */}
      <div className="mb-7 flex flex-wrap gap-6 text-sm">
        {[FiThermometer].map((Icon, index) => (
          <span key={index} className="flex items-center gap-2">
            <Icon className="text-white/20" />
            <span className="h-4 w-20 rounded bg-white/10" />
          </span>
        ))}
      </div>

      {/* Hourly Items */}
      <div className="flex overflow-hidden">
        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={index}
            className="w-35 shrink-0 flex flex-col items-center gap-4 text-sm"
          >
            <div className="h-4 w-12 rounded bg-white/10" />

            <div className="h-9 w-9 rounded-full bg-white/10" />

            <div className="h-4 w-10 rounded bg-white/10" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default HourlyForecastLoading;
