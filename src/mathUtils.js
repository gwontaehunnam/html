'use strict';

/**
 * Clamp a number between a minimum and maximum.
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function clamp(value, min, max) {
  if (min > max) {
    throw new RangeError('min cannot be greater than max');
  }
  return Math.min(Math.max(value, min), max);
}

/**
 * Sum an array of numbers.
 * @param {number[]} numbers
 * @returns {number}
 */
function sum(numbers) {
  if (!Array.isArray(numbers)) {
    throw new TypeError('sum expects an array');
  }
  return numbers.reduce((acc, n) => acc + n, 0);
}

/**
 * Arithmetic mean of an array of numbers.
 * @param {number[]} numbers
 * @returns {number}
 */
function mean(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error('mean expects a non-empty array');
  }
  return sum(numbers) / numbers.length;
}

/**
 * Determine whether an integer is prime.
 * @param {number} n
 * @returns {boolean}
 */
function isPrime(n) {
  if (!Number.isInteger(n)) {
    throw new TypeError('isPrime expects an integer');
  }
  if (n < 2) {
    return false;
  }
  for (let i = 2; i * i <= n; i += 1) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

/**
 * Compute factorial of a non-negative integer.
 * @param {number} n
 * @returns {number}
 */
function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError('factorial expects a non-negative integer');
  }
  let result = 1;
  for (let i = 2; i <= n; i += 1) {
    result *= i;
  }
  return result;
}

module.exports = { clamp, sum, mean, isPrime, factorial };
