"use client";
import React, { useEffect, useState } from "react";
import getWeather from "../services/getWeather";
import CurrentWeather from "./CurrentWeather";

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
  //   console.log(dataWeather);

  return (
    <>
      <h1>{error && error}</h1>
      <CurrentWeather weather={dataWeather.current} loading={loading} />
    </>
  );
};

export default Weather;
