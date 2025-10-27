/**
 * Film detail page
 */

import { fetchFilmById } from "./utils/api.js";
import { getElementById, showLoading, showError } from "./utils/dom.js";

/**
 * Get film ID from URL query parameter
 * @returns {string|null} Film ID
 */
function getFilmIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  console.log("Fetching film ID from URL:", params.toString());
  return params.get("id");
}

/**
 * Create film detail view
 * @param {Object} film - Film object
 * @returns {string} HTML string
 */
function createFilmDetail(film) {
  return `
    <div class="film-detail">
      <div class="film-detail-header">
        <img src="${film.image}" alt="${escapeHtml(
    film.title
  )}" class="film-detail-image">
        <div class="film-detail-info">
          <h2 class="film-detail-title">${escapeHtml(film.title)}</h2>
          <p class="film-detail-original">${escapeHtml(
            film.original_title
          )} (${escapeHtml(film.original_title_romanised)})</p>
          
          <div class="film-detail-meta">
            <div class="meta-item">
              <strong>Director:</strong> ${escapeHtml(film.director)}
            </div>
            <div class="meta-item">
              <strong>Producer:</strong> ${escapeHtml(film.producer)}
            </div>
            <div class="meta-item">
              <strong>Release Date:</strong> ${escapeHtml(film.release_date)}
            </div>
            <div class="meta-item">
              <strong>Running Time:</strong> ${film.running_time} minutes
            </div>
            <div class="meta-item">
              <strong>Rating:</strong> ${film.rt_score}/100
            </div>
          </div>
        </div>
      </div>
      
      <div class="film-detail-description">
        <h3>Synopsis</h3>
        <p>${escapeHtml(film.description)}</p>
      </div>
      
      ${
        film.movie_banner
          ? `
        <div class="film-detail-banner">
          <img src="${film.movie_banner}" alt="${escapeHtml(
              film.title
            )} banner" class="banner-image">
        </div>
      `
          : ""
      }
    </div>
  `;
}

/**
 * Escape HTML to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
  if (!text) return "";
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Initialize the detail page
 */
async function init() {
  const container = getElementById("film-detail-container");
  const filmId = getFilmIdFromUrl();

  if (!filmId) {
    showError(container, "No film ID provided");
    return;
  }

  try {
    showLoading(container, "Loading film details...");

    const film = await fetchFilmById(filmId);

    container.innerHTML = createFilmDetail(film);

    // Update page title
    document.title = `${film.title} - Studio Ghibli`;

    console.log("Successfully loaded film:", film.title);
  } catch (error) {
    showError(container, error.message);
    console.error("Failed to load film details:", error);
  }
}

// Start when DOM is ready
document.addEventListener("DOMContentLoaded", init);
