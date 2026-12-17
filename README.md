# Weather App

A modern, responsive weather application built with **Next.js**, **React**, and **Tailwind CSS**. Get real-time weather information, explore hourly and 7-day forecasts, and search for weather conditions in cities around the world.

**[Live Demo](https://weather-app-mehrandevs.vercel.app/)**

## Features

- **Current Weather:** View current temperature and weather conditions.
- **City Search:** Search for cities and explore their weather information.
- **Current Location:** Get weather information based on your device's location.
- **Location Memory:** Remembers your last selected location.
- **Hourly Forecast:** Check upcoming weather conditions throughout the day.
- **7-Day Forecast:** View weather predictions for the next seven days.
- **Weather Details:** Access additional information, including humidity, wind speed, and precipitation.
- **Dynamic Backgrounds:** Weather-based video backgrounds that adapt to current conditions and day or night.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Loading States:** Skeleton loading components for a smoother user experience.
- **Notifications:** User feedback through toast notifications.
- **Progressive Web App (PWA):** Installable on supported devices, with a dedicated app icon and an app-like experience.

## Technologies

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React | User interface |
| JavaScript | Application logic |
| Tailwind CSS | Styling and responsive design |
| Open-Meteo API | Weather data and forecasts |
| Nominatim | Location search and geocoding |
| React Icons | Interface icons |
| React Toastify | Notifications |
| React Loading Skeleton | Loading states |
| PWA | Web App Manifest and installation support |

## APIs & Data Sources

- **[Open-Meteo](https://open-meteo.com/):** Provides current weather conditions, hourly forecasts, and daily forecasts.
- **[Nominatim](https://nominatim.org/):** Used for location search and geocoding.

## Project Structure

```text
weather-app/
├── app/
│   ├── components/
│   │   ├── ui/
│   │   ├── CurrentWeather.js
│   │   ├── DailyForecast.js
│   │   ├── HourlyForecast.js
│   │   ├── SearchLocation.js
│   │   └── Weather.js
│   ├── fonts/
│   ├── services/
│   │   ├── formatDate.js
│   │   ├── geocoding.js
│   │   └── getWeather.js
│   ├── utils/
│   │   ├── getUserLocation.js
│   │   ├── getWeatherIcon.js
│   │   └── weatherCodes.js
│   ├── globals.css
│   ├── layout.js
│   ├── manifest.js
│   └── page.js
├── public/
│   ├── backgrounds/
│   ├── icon/
│   └── icons_weather/
└── README.md
```

## About This Project

This project was built to practice and improve my frontend development skills using modern web technologies.

The main focus was on working with external APIs, handling asynchronous data, building reusable components, implementing responsive layouts, and creating a smooth user experience.

It also includes PWA functionality, allowing users to install the application on supported devices.

## Author

**Mehran Sharifi**  
Frontend Developer

- **GitHub:** [@mehrandevs](https://github.com/mehrandevs)
- **Live Demo:** [Weather App](https://weather-app-mehrandevs.vercel.app/)
