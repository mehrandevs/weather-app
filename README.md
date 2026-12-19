# Weather App

A modern, responsive weather application built with **Next.js**, **React**, and **Tailwind CSS**. Get current weather information, explore hourly and 7-day forecasts, and search for weather conditions in cities around the world.

**[Live Demo](https://weather-app-mehrandevs.vercel.app/)**

## Features

- **Current Weather:** View current temperature and weather conditions.
- **City Search:** Search for cities and retrieve their geographic coordinates.
- **Current Location:** Detect your device's location and display the corresponding city and weather information.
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
| Open-Meteo Geocoding API | City search and geographic coordinates |
| Open-Meteo Weather API | Current weather and forecasts |
| Nominatim API | Reverse geocoding and location identification |
| Browser Geolocation API | Accessing the user's device coordinates |
| React Icons | Interface icons |
| React Toastify | Notifications |
| React Loading Skeleton | Loading states |
| PWA | Web App Manifest and installation support |

## APIs & Data Sources

This application uses three external APIs and browser geolocation to handle city search, location detection, and weather data.

### 1. Open-Meteo Geocoding API

Used when a user searches for a city by name.

- Accepts a city name as input.
- Returns matching location information.
- Provides geographic coordinates (latitude and longitude).

### 2. Nominatim API

Used for reverse geocoding when the user accesses their current location.

- Receives the coordinates obtained from the browser's Geolocation API.
- Converts geographic coordinates into readable location information.
- Returns details such as city and country.

### 3. Open-Meteo Weather API

Used to retrieve weather information based on geographic coordinates.

- Current weather conditions.
- Hourly weather forecasts.
- 7-day weather forecasts.
- Additional weather details such as humidity, wind speed, and precipitation.

### Browser Geolocation API

The browser's built-in Geolocation API obtains the user's current geographic coordinates with their permission. These coordinates are then used with Nominatim to identify the location and Open-Meteo to retrieve weather data.

### Location and Weather Flow

**City Search:**

1. The user enters a city name.
2. Open-Meteo Geocoding API searches for the location.
3. The selected city's coordinates are passed to Open-Meteo Weather API.
4. Weather information is displayed.

**Current Location:**

1. The browser requests permission to access the user's location.
2. Browser Geolocation API retrieves the coordinates.
3. Nominatim converts the coordinates into readable location information.
4. Open-Meteo Weather API retrieves weather data using the same coordinates.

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
- **Instagram:** [@mehrandevs](https://www.instagram.com/mehrandevs)
- **Live Demo:** [Weather App](https://weather-app-mehrandevs.vercel.app/)
