import React from "react";

const DailyForecastLoading = () => {
  return (
    <>
      <section className="py-10">
        <div className="h-7 w-40 rounded-md bg-white/10 animate-pulse mb-6" />

        <div className="flex overflow-x-auto gap-4">
          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className="w-40 shrink-0 flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/45 p-4 backdrop-blur-md"
            >
              <div className="h-5 w-14 rounded-md bg-white/10 animate-pulse" />

              <div className="w-14 h-14 rounded-full bg-white/10 animate-pulse" />

              <div className="w-full flex justify-between border-t border-white/10 pt-3">
                <div className="flex flex-col gap-2">
                  <div className="h-3 w-8 rounded bg-white/10 animate-pulse" />
                  <div className="h-5 w-10 rounded bg-white/10 animate-pulse" />
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="h-3 w-8 rounded bg-white/10 animate-pulse" />
                  <div className="h-5 w-10 rounded bg-white/10 animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default DailyForecastLoading;
