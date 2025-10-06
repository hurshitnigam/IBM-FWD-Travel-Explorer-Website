
export const API_KEYS = {
  UNSPLASH: import.meta.env.VITE_UNSPLASH_KEY,
  OPENWEATHER: import.meta.env.VITE_OPENWEATHER_KEY, 
};

export const API_ENDPOINTS = {
  UNSPLASH: "https://api.unsplash.com/search/photos",
  WEATHER: "https://api.openweathermap.org/data/2.5/weather",
};

// App Constants
export const PHOTOS_PER_PAGE = 6;
export const WEATHER_UNITS = "metric";
