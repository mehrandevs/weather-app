"use client";
import React, { useEffect, useState } from "react";
import getWeather from "../services/getWeather";
import CurrentWeather from "./CurrentWeather";
import HourlyForecast from "./HourlyForecast";
import DailyForecast from "./DailyForecast";

const Weather = ({ location, onWeatherChange }) => {
  const [dataWeather, setDataWeather] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    onWeatherChange(dataWeather);
  }, [dataWeather]);
  useEffect(() => {
    if (!location) {
      setLoading(true);
      return;
    }

    setError(null);
    const fetchWeather = async () => {
      try {
        const result = await getWeather(location.latitude, location.longitude);
        setDataWeather(result);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [location]);

  return (
    <>
      <h1>{error && error}</h1>
      <CurrentWeather weather={dataWeather.current} loading={loading} />
      <HourlyForecast
        weather={dataWeather.hourly}
        currentTime={dataWeather.current?.time}
        loading={loading}
      />
      <DailyForecast weather={dataWeather.daily} loading={loading} />
    </>
  );
};

export default Weather;
