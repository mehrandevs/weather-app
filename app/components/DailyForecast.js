"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { TiWeatherDownpour } from "react-icons/ti";
import { getWeatherIcon } from "../utils/getWeatherIcon";
import DailyForecastLoading from "./ui/DailyForecastLoading";

const DailyForecast = ({ weather, loading }) => {
  const [times, setTimes] = useState([]);
  const [weatherCodes, setWeatherCodes] = useState([]);
  const [temperaturesMin, setTemperaturesMin] = useState([]);
  const [temperaturesMax, setTemperaturesMax] = useState([]);

  const formatTime = (data) => {
    return new Date(data).toLocaleDateString("en-US", {
      weekday: "long",
    });
  };

  useEffect(() => {
    if (!weather) return;

    setTimes(weather.time.slice(1));
    setWeatherCodes(weather.weather_code);
    setTemperaturesMin(weather.temperature_2m_min);
    setTemperaturesMax(weather.temperature_2m_max);
  }, [weather]);

  if (loading) {
    return <DailyForecastLoading />;
  }
  return (
    <>
      <section className="py-10">
        <h2 className="mb-6 text-xl font-semibold text-sky-300">
          Weekly Forecast
        </h2>

        <div className="">
          <div className="flex overflow-scroll gap-4">
            <div className="w-40 shrink-0 flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/45 p-4 backdrop-blur-md transition hover:border-sky-300/50">
              <p className="text-sm font-semibold text-white">Today</p>

              <Image
                src={getWeatherIcon(weatherCodes[0])}
                alt="Weather"
                width={56}
                height={56}
              />

              <div className="w-full flex justify-between border-t border-white/10 pt-3">
                <div>
                  <p className="text-xs text-white/50">Low</p>
                  <p className="text-base font-semibold text-white">
                    {temperaturesMin[0]?.toFixed(0)}°
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-white/50">High</p>
                  <p className="text-base font-semibold text-white">
                    {temperaturesMax[0]?.toFixed(0)}°
                  </p>
                </div>
              </div>
            </div>
            {times.map((time, index) => {
              return (
                <div
                  key={index + 1}
                  className="w-40 shrink-0 flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/45 p-4 backdrop-blur-md transition hover:border-sky-300/50"
                >
                  <p className="text-sm font-semibold text-white">
                    {formatTime(time)}
                  </p>

                  <Image
                    src={getWeatherIcon(weatherCodes[index + 1])}
                    alt="Weather"
                    width={56}
                    height={56}
                  />

                  <div className="w-full flex justify-between border-t border-white/10 pt-3">
                    <div>
                      <p className="text-xs text-white/50">Low</p>
                      <p className="text-base font-semibold text-white">
                        {temperaturesMin[index + 1]?.toFixed(0)}°
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-white/50">High</p>
                      <p className="text-base font-semibold text-white">
                        {temperaturesMax[index + 1]?.toFixed(0)}°
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default DailyForecast;
