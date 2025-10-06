import { API_KEYS, API_ENDPOINTS, WEATHER_UNITS } from "../../utils/constants";

export const fetchWeatherData = async (lat, lon) => {
  try {
    const url = `${API_ENDPOINTS.WEATHER}?lat=${lat}&lon=${lon}&units=${WEATHER_UNITS}&appid=${API_KEYS.OPENWEATHER}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching weather:", error);
    return null;
  }
};
