import React from "react";

const manifest = () => {
  return {
    id: "/",
    name: "Weather App",
    short_name: "Weather",
    description:
      "Accurate weather forecasts with current conditions and daily forecasts.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0f172a",
    theme_color: "#0f172a",
    icons: [
      {
        src: "/icon/icon.jpeg",
        sizes: "192x192",
        type: "image/jpeg",
      },
    ],
  };
};

export default manifest;
