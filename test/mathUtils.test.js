'use strict';

const { clamp, sum, mean, isPrime, factorial } = require('../src/mathUtils');

describe('mathUtils', () => {
  describe('clamp', () => {
    test('clamps within range', () => {
      expect(clamp(5, 0, 10)).toBe(5);
    });

    test('clamps below min', () => {
      expect(clamp(-1, 0, 10)).toBe(0);
    });

    test('clamps above max', () => {
      expect(clamp(99, 0, 10)).toBe(10);
    });

    test('throws when min > max', () => {
      expect(() => clamp(1, 10, 0)).toThrow(RangeError);
    });
  });

  describe('sum', () => {
    test('sums an array', () => {
      expect(sum([1, 2, 3])).toBe(6);
    });

    test('returns 0 for an empty array', () => {
      expect(sum([])).toBe(0);
    });

    test('throws on non-array input', () => {
      expect(() => sum('nope')).toThrow(TypeError);
    });
  });

  describe('mean', () => {
    test('computes the arithmetic mean', () => {
      expect(mean([2, 4, 6])).toBe(4);
    });

    test('throws on empty or non-array input', () => {
      expect(() => mean([])).toThrow();
      expect(() => mean('nope')).toThrow();
    });
  });

  describe('isPrime', () => {
    test('identifies a prime', () => {
      expect(isPrime(7)).toBe(true);
    });

    test('rejects non-primes and values below 2', () => {
      expect(isPrime(1)).toBe(false);
      expect(isPrime(9)).toBe(false);
    });

    test('throws on non-integer input', () => {
      expect(() => isPrime(2.5)).toThrow(TypeError);
    });
  });

  describe('factorial', () => {
    test('computes factorial of 0 and 5', () => {
      expect(factorial(0)).toBe(1);
      expect(factorial(5)).toBe(120);
    });

    test('throws on negative or non-integer input', () => {
      expect(() => factorial(-1)).toThrow(RangeError);
      expect(() => factorial(1.5)).toThrow(RangeError);
    });
  });
});
