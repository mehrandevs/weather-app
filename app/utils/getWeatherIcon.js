export const getWeatherIcon = (code, isDay) => {
  const time = isDay ? "day" : "night";

  const weatherIcons = {
    0: isDay ? "day.svg" : "night.svg",

    1: `cloudy-${time}-1.svg`,
    2: `cloudy-${time}-2.svg`,
    3: "cloudy.svg",

    45: "cloudy.svg",
    48: "cloudy.svg",

    51: "rainy-1.svg",
    53: "rainy-2.svg",
    55: "rainy-3.svg",

    61: "rainy-2.svg",
    63: "rainy-4.svg",
    65: "rainy-7.svg",

    71: "snowy-1.svg",
    73: "snowy-3.svg",
    75: "snowy-6.svg",

    80: "rainy-3.svg",
    81: "rainy-5.svg",
    82: "rainy-7.svg",

    95: "thunder.svg",
    96: "thunder.svg",
    99: "thunder.svg",
  };

  return `/icons_weather/${weatherIcons[code] || "weather.svg"}`;
};
