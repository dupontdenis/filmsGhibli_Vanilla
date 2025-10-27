/**
 * General helper utilities
 */

/**
 * Search films by title or description
 * @param {Array} films - Array of film objects
 * @param {string} query - Search query
 * @returns {Array} Matching films
 */
export function searchFilms(films, query) {
  const lowerQuery = query.toLowerCase();
  return films.filter(
    (film) =>
      film.title.toLowerCase().includes(lowerQuery) ||
      film.description.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export function truncateText(text, maxLength = 150) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + "...";
}
