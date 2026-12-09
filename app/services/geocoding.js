const geocoding = async (value) => {
  const isPersian = /[\u0600-\u06FF]/.test(value);

  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(value)}&count=5&language=${isPersian ? "fa" : "en"}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch location data. Please try again.");
  }
  const { results } = await response.json();

  return {
    results,
  };
};

export default geocoding;
