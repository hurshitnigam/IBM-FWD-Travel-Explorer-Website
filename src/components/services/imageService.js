import { API_KEYS, API_ENDPOINTS, PHOTOS_PER_PAGE } from "../../utils/constants";

export const fetchDestinationImages = async (destination) => {
  try {
    const query = encodeURIComponent(
      `${destination.name} ${destination.country}`
    );
    const url = `${API_ENDPOINTS.UNSPLASH}?query=${query}&per_page=${PHOTOS_PER_PAGE}&client_id=${API_KEYS.UNSPLASH}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch images");
    }

    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error("Error fetching images:", error);
    return [];
  }
};
