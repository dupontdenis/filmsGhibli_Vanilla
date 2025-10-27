/**
 * Main application entry point
 * Studio Ghibli Films Gallery
 */

import { fetchFilms } from "./utils/api.js";
import {
  getElementById,
  renderFilms,
  showLoading,
  showError,
} from "./utils/dom.js";

/**
 * Initialize the application
 */
async function init() {
  const container = getElementById("films-container");

  try {
    // Show loading state
    showLoading(container);

    // Fetch films from API
    const films = await fetchFilms();

    // Render films to the DOM
    renderFilms(container, films);

    console.log(`Successfully loaded ${films.length} films`);
  } catch (error) {
    // Handle errors
    showError(container, error.message);
    console.error("Failed to initialize app:", error);
  }
}

/**
 * Start the application when DOM is ready
 */
document.addEventListener("DOMContentLoaded", init);
