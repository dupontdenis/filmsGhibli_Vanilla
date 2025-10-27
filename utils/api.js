/**
 * API utilities for fetching Studio Ghibli data
 */

const API_BASE_URL = "https://ghibliapi.vercel.app";

/**
 * Fetch all Studio Ghibli films
 * @returns {Promise<Array>} Array of film objects
 * @throws {Error} If the fetch fails
 */
export async function fetchFilms() {
  try {
    const response = await fetch(`${API_BASE_URL}/films`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const films = await response.json();

    if (!Array.isArray(films)) {
      throw new Error("Invalid API response format");
    }

    return films;
  } catch (error) {
    console.error("Error fetching films:", error);

    // Provide more specific error messages
    if (error.name === "TypeError" && error.message === "Failed to fetch") {
      throw new Error(
        "Unable to connect to the API. Please check your internet connection or try again later."
      );
    }

    throw error;
  }
}

/**
 * Fetch a single film by ID
 * @param {string} id - Film ID
 * @returns {Promise<Object>} Film object
 */
export async function fetchFilmById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/films/${id}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching film ${id}:`, error);
    throw error;
  }
}
