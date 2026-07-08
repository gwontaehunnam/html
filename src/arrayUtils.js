'use strict';

/**
 * Return a new array with duplicate values removed (order preserved).
 * @param {Array} arr
 * @returns {Array}
 */
function unique(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('unique expects an array');
  }
  return [...new Set(arr)];
}

/**
 * Split an array into chunks of a given size.
 * @param {Array} arr
 * @param {number} size
 * @returns {Array<Array>}
 */
function chunk(arr, size) {
  if (!Array.isArray(arr)) {
    throw new TypeError('chunk expects an array');
  }
  if (!Number.isInteger(size) || size <= 0) {
    throw new RangeError('size must be a positive integer');
  }
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

/**
 * Flatten a nested array by one level.
 * @param {Array} arr
 * @returns {Array}
 */
function flatten(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('flatten expects an array');
  }
  return arr.reduce(
    (acc, item) => acc.concat(Array.isArray(item) ? item : [item]),
    []
  );
}

/**
 * Group array items by the result of a key function.
 * @param {Array} arr
 * @param {(item: any) => string} keyFn
 * @returns {Object<string, Array>}
 */
function groupBy(arr, keyFn) {
  if (!Array.isArray(arr)) {
    throw new TypeError('groupBy expects an array');
  }
  if (typeof keyFn !== 'function') {
    throw new TypeError('keyFn must be a function');
  }
  return arr.reduce((acc, item) => {
    const key = keyFn(item);
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(item);
    return acc;
  }, {});
}

module.exports = { unique, chunk, flatten, groupBy };
