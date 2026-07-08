'use strict';

/**
 * Validate an email address using a pragmatic pattern.
 * @param {string} value
 * @returns {boolean}
 */
function isEmail(value) {
  if (typeof value !== 'string') {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/**
 * Validate a http(s) URL.
 * @param {string} value
 * @returns {boolean}
 */
function isUrl(value) {
  if (typeof value !== 'string') {
    return false;
  }
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (err) {
    return false;
  }
}

/**
 * Check whether a value is empty (null, undefined, empty string/array/object).
 * @param {*} value
 * @returns {boolean}
 */
function isEmpty(value) {
  if (value == null) {
    return true;
  }
  if (typeof value === 'string' || Array.isArray(value)) {
    return value.length === 0;
  }
  if (typeof value === 'object') {
    return Object.keys(value).length === 0;
  }
  return false;
}

module.exports = { isEmail, isUrl, isEmpty };
