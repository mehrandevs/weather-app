"use client";
import React, { useEffect, useState } from "react";
import getWeather from "../services/getWeather";

const Weather = ({ location }) => {
  const [dataWeather, setDataWeather] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
  console.log(dataWeather);

  return <div>درسته</div>;
};

export default Weather;
