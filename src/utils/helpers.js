/**
 * Utility helper functions
 */

/**
 * Capitalizes the first letter of a string
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Validates if a string is a valid name (letters, spaces, hyphens only)
 * @param {string} str - String to validate
 * @returns {boolean} True if valid name
 */
function isValidName(str) {
  return /^[a-zA-Z\s\-]+$/.test(str);
}

/**
 * Formats a message with optional styling
 * @param {string} message - Message to format
 * @param {Object} options - Formatting options
 * @returns {string} Formatted message
 */
function formatMessage(message, options = {}) {
  let formatted = message;

  if (options.timestamp) {
    formatted = [];
  }

  if (options.uppercase) {
    formatted = formatted.toUpperCase();
  }

  return formatted;
}

module.exports = {
  capitalize,
  isValidName,
  formatMessage,
};
