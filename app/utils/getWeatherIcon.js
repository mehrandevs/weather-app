export const getWeatherIcon = (code, isDay) => {
  const time = isDay ? "day" : "night";

  const weatherIcons = {
    // Clear sky
    0: `${time}.svg`,

    // Cloudy
    1: `cloudy-${time}-1.svg`,
    2: `cloudy-${time}-2.svg`,
    3: "cloudy.svg",

    // Fog
    45: "cloudy.svg",
    48: "cloudy.svg",

    // Drizzle
    51: "rainy-1.svg",
    53: "rainy-2.svg",
    55: "rainy-3.svg",

    // Freezing drizzle
    56: "rainy-1.svg",
    57: "rainy-3.svg",

    // Rain
    61: "rainy-2.svg",
    63: "rainy-4.svg",
    65: "rainy-7.svg",

    // Freezing rain
    66: "rainy-2.svg",
    67: "rainy-7.svg",

    // Snow
    71: "snowy-1.svg",
    73: "snowy-3.svg",
    75: "snowy-6.svg",
    77: "snowy-1.svg",

    // Rain showers
    80: "rainy-3.svg",
    81: "rainy-5.svg",
    82: "rainy-7.svg",

    // Snow showers
    85: "snowy-3.svg",
    86: "snowy-6.svg",

    // Thunderstorm
    95: "thunder.svg",
    96: "thunder.svg",
    99: "thunder.svg",
  };

  const icon = weatherIcons[code] || "cloudy.svg";

  return `/icons_weather/${icon}`;
};
