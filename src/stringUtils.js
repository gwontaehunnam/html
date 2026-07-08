'use strict';

/**
 * Capitalize the first character of a string.
 * @param {string} str
 * @returns {string}
 */
function capitalize(str) {
  if (typeof str !== 'string') {
    throw new TypeError('capitalize expects a string');
  }
  if (str.length === 0) {
    return str;
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Convert a string to a URL-friendly slug.
 * @param {string} str
 * @returns {string}
 */
function slugify(str) {
  if (typeof str !== 'string') {
    throw new TypeError('slugify expects a string');
  }
  return str
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncate a string to a maximum length, appending a suffix when cut.
 * @param {string} str
 * @param {number} maxLength
 * @param {string} [suffix]
 * @returns {string}
 */
function truncate(str, maxLength, suffix = '...') {
  if (typeof str !== 'string') {
    throw new TypeError('truncate expects a string');
  }
  if (str.length <= maxLength) {
    return str;
  }
  return str.slice(0, Math.max(0, maxLength - suffix.length)) + suffix;
}

/**
 * Reverse the characters of a string.
 * @param {string} str
 * @returns {string}
 */
function reverse(str) {
  if (typeof str !== 'string') {
    throw new TypeError('reverse expects a string');
  }
  return str.split('').reverse().join('');
}

module.exports = { capitalize, slugify, truncate, reverse };
