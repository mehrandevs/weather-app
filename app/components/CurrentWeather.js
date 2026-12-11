import React from "react";
import { TiWeatherDownpour, TiWeatherCloudy } from "react-icons/ti";

import { FiWind, FiDroplet } from "react-icons/fi";
import CurrentWeatherLoading from "./ui/CurrentWeatherLoading";
import { weatherCodes } from "../utils/weatherCodes";
import { formatDate } from "../services/formatDate";
import Image from "next/image";
import { getWeatherIcon } from "../utils/getWeatherIcon";
const CurrentWeather = ({ weather, loading }) => {
  console.log(weather);

  const description = weatherCodes[weather?.weatherCode];

  const weatherDescription =
    typeof description === "object"
      ? description[weather.isDay ? "day" : "night"]
      : description;
  if (loading) {
    return <CurrentWeatherLoading />;
  }
  return (
    <>
      <section className="grid gap-8 py-12 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-3 text-lg font-semibold text-sky-300">
            Today's Weather Forecast
          </p>

          <p className="text-sm text-white/70">{formatDate(weather?.time)}</p>

          <div className="mt-4 flex items-start gap-3">
            <span className="text-7xl font-semibold tracking-tight">
              {weather?.temperature.toFixed(0)}°
            </span>
            <span className="mt-3 text-xl">C</span>
          </div>

          <p className="mt-2 text-sm text-white/70">
            Feels like {weather?.feelsLike.toFixed()}° C
          </p>
        </div>

        <div className="flex items-center justify-start md:justify-end">
          {/* <TiWeatherDownpour className="text-8xl text-sky-300 md:text-9xl" /> */}
          <Image
            src={getWeatherIcon(weather?.weatherCode, weather?.isDay)}
            alt="Weather"
            width={250}
            height={50}
          />
          <div>
            <h2 className="mb-4 text-2xl font-semibold">
              {weatherDescription}
            </h2>

            <div className="space-y-3 text-sm text-white/80">
              <p className="flex items-center gap-2">
                <FiDroplet /> Probability of Precipitation :
                {weather?.precipitationProbability ?? "--"} %
              </p>
              <p className="flex items-center gap-2">
                <FiDroplet /> Precipitation: {weather?.precipitation} mm
              </p>
              <p className="flex items-center gap-2">
                <FiDroplet /> Humidity: {weather?.humidity} %
              </p>
              <p className="flex items-center gap-2">
                <FiWind /> Wind: {weather?.windSpeed} km/h
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CurrentWeather;
