const BASE_URL = "https://api.open-meteo.com/v1/forecast";

const getWeather = async (latitude, longitude) => {
  try {
    const params = new URLSearchParams({
      latitude,
      longitude,

      current: [
        "temperature_2m",
        "relative_humidity_2m",
        "weather_code",
        "apparent_temperature",
        "wind_speed_10m",
        "precipitation",
        "is_day",
      ].join(","),

      hourly: [
        "temperature_2m",
        "relative_humidity_2m",
        "weather_code",
        "wind_speed_10m",
        "precipitation_probability",
        "precipitation",
        "is_day",
      ].join(","),

      daily: [
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min",
        "precipitation_sum",
        "precipitation_probability_max",
        "wind_speed_10m_max",
        "sunrise",
        "sunset",
      ].join(","),

      forecast_days: 7,
      timezone: "auto",
    });
    const res = await fetch(`${BASE_URL}?${params}`);

    if (!res.ok) {
      throw new Error("Failed to fetch weather data");
    }
    const data = await res.json();
    const currentTime = data.current.time;
    const currentHourIndex = data.hourly.time.findIndex(
      (item) => item === currentTime,
    );

    const precipitationProbability =
      currentHourIndex !== -1
        ? data.hourly.precipitation_probability[currentHourIndex]
        : null;

    return {
      current: {
        temperature: data.current.temperature_2m,
        feelsLike: data.current.apparent_temperature,
        humidity: data.current.relative_humidity_2m,
        weatherCode: data.current.weather_code,
        windSpeed: data.current.wind_speed_10m,
        precipitation: data.current.precipitation,
        precipitationProbability,
        isDay: data.current.is_day,
        time: data.current.time,
      },

      hourly: data.hourly,

      daily: data.daily,

      timezone: data.timezone,
      timeZoneAbbreviation: data.timezone_abbreviation,
    };
  } catch (error) {
    console.error("Weather API Error:", error);
    throw error;
  }
};

export default getWeather;
