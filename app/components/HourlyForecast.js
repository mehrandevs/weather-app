import React from "react";
import { TiWeatherDownpour, TiWeatherCloudy } from "react-icons/ti";

import {
  FiMapPin,
  FiSearch,
  FiWind,
  FiDroplet,
  FiThermometer,
} from "react-icons/fi";
import { useState } from "react";
import { useEffect } from "react";
import HourlyForecastLoading from "./ui/HourlyForecastLoading";
import Image from "next/image";
import { getWeatherIcon } from "../utils/getWeatherIcon";

const HourlyForecast = ({ weather, loading, currentTime }) => {
  console.log(weather);
  console.log("currentTime:" + currentTime);
  const [times, setTimes] = useState([]);
  const [temperatures, setTemperatures] = useState([]);
  const [weatherCodes, SetWeatherCodes] = useState([]);
  const [isDays, SetIsDays] = useState([]);
  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };
  useEffect(() => {
    if (!weather || !currentTime) return;

    const now = `${currentTime.slice(0, 14)}00`;
    const startIndex = weather.time.findIndex((time) => time >= now) + 1;
    const times = weather.time.slice(startIndex, startIndex + 12);

    setTimes(times);
    setTemperatures(weather.temperature_2m.slice(startIndex, startIndex + 12));
    SetWeatherCodes(weather.weather_code.slice(startIndex, startIndex + 12));
    SetIsDays(weather.is_day.slice(startIndex, startIndex + 12));
  }, [weather, currentTime]);
  if (loading) return <HourlyForecastLoading />;
  return (
    <>
      <section className="rounded-2xl border border-white/10 bg-slate-950/45 p-5 backdrop-blur-md md:p-7">
        <div className="mb-7 flex flex-wrap gap-6 text-sm text-white/80">
          <span className="flex items-center gap-2">
            <FiThermometer /> Temperature
          </span>
          {/* <span className="flex items-center gap-2">
            <FiWind /> Wind
            <FiWind className="text-sky-300 text-xl" />
          </span>
          <span className="flex items-center gap-2">
            <FiDroplet /> Precipitation
          </span> */}
        </div>

        <div className="flex overflow-scroll">
          {times.map((time, index) => (
            <div
              key={index}
              className="w-35 shrink-0 flex flex-col items-center gap-4 text-sm"
            >
              <span className="text-white/70">{formatTime(time)}</span>
              {/* <TiWeatherCloudy className="text-3xl text-sky-300" /> */}
              <Image
                src={getWeatherIcon(weatherCodes[index], isDays[index])}
                alt="Weather"
                width={50}
                height={50}
              />
              <span className="font-semibold">
                {temperatures[index].toFixed(0)}°{" "}
                <span className="mt-3">C</span>
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default HourlyForecast;
