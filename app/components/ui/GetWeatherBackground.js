const GetWeatherBackground = ({ weather }) => {
  if (!weather) return null;

  const weatherCode = weather?.current?.weatherCode;
  const isDay = weather?.current?.isDay === 1;

  const getBackgroundVideo = () => {
    if (weatherCode === 0) return isDay ? "ClearDay.mp4" : "ClearNight.mp4";

    if ([1, 2, 3, 45, 48].includes(weatherCode))
      return isDay ? "CloudyDay.mp4" : "CloudyNight.mp4";

    if (
      [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(weatherCode)
    )
      return isDay ? "RainyDay.mp4" : "RainyNight.mp4";

    if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) return "Snowy.mp4";

    if ([95, 96, 99].includes(weatherCode)) return "Stormy.mp4";

    return isDay ? "Sunny.mp4" : "ClearNight.mp4";
  };

  return (
    <video
      key={`${weatherCode}-${isDay}`}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      aria-hidden="true"
      className="fixed inset-0 -z-10 h-full w-full object-cover"
    >
      <source
        src={`/backgrounds/${getBackgroundVideo(weatherCode)}`}
        type="video/mp4"
      />
    </video>
  );
};

export default GetWeatherBackground;
