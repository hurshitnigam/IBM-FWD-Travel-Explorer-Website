import { useState, useEffect } from "react";
import { fetchWeatherData } from "../services/weatherService";

export const useWeather = (destination) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!destination) {
      setWeatherData(null);
      return;
    }

    const getWeather = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchWeatherData(destination.lat, destination.lon);
        setWeatherData(data);
      } catch (error) {
        console.error("Error fetching weather:", error);
        setError("Failed to load weather data");
        setWeatherData(null);
      } finally {
        setLoading(false);
      }
    };

    getWeather();
  }, [destination]);

  return { weatherData, loading, error };
};
