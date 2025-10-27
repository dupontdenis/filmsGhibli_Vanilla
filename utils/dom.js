/**
 * DOM manipulation utilities
 */

/**
 * Create a film card element
 * @param {Object} film - Film data object
 * @returns {HTMLElement} Card element
 */
export function createFilmCard(film) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${film.image}" alt="${escapeHtml(film.title)}" class="card-image">
    <div class="card-body">
      <h2 class="card-title">${escapeHtml(film.title)}</h2>
      <p class="card-director">${escapeHtml(film.director)}</p>
      <a href="film.html?id=${film.id}" class="card-link">View Details →</a>
    </div>
  `;

  return card;
}

/**
 * Display loading message
 * @param {HTMLElement} container - Container element
 * @param {string} message - Loading message
 */
export function showLoading(container, message = "Loading films...") {
  container.innerHTML = `<p class="loading">${escapeHtml(message)}</p>`;
}

/**
 * Display error message
 * @param {HTMLElement} container - Container element
 * @param {string} message - Error message
 */
export function showError(container, message) {
  container.innerHTML = `<p class="error">Error: ${escapeHtml(message)}</p>`;
}

/**
 * Clear container contents
 * @param {HTMLElement} container - Container element
 */
export function clearContainer(container) {
  container.innerHTML = "";
}

/**
 * Render multiple film cards
 * @param {HTMLElement} container - Container element
 * @param {Array} films - Array of film objects
 */
export function renderFilms(container, films) {
  clearContainer(container);

  films.forEach((film) => {
    const card = createFilmCard(film);
    container.appendChild(card);
  });
}

/**
 * Escape HTML to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Get element by ID with error handling
 * @param {string} id - Element ID
 * @returns {HTMLElement} Element
 * @throws {Error} If element not found
 */
export function getElementById(id) {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Element with id '${id}' not found`);
  }
  return element;
}
