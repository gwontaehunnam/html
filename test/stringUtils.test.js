'use strict';

const { capitalize, slugify, truncate, reverse } = require('../src/stringUtils');

describe('stringUtils', () => {
  describe('capitalize', () => {
    test('capitalizes the first letter', () => {
      expect(capitalize('hello')).toBe('Hello');
    });

    test('returns empty string unchanged', () => {
      expect(capitalize('')).toBe('');
    });

    test('throws on non-string input', () => {
      expect(() => capitalize(42)).toThrow(TypeError);
    });
  });

  describe('slugify', () => {
    test('converts a title to a slug', () => {
      expect(slugify('Hello, World!')).toBe('hello-world');
    });

    test('trims leading/trailing separators', () => {
      expect(slugify('  --Hi There--  ')).toBe('hi-there');
    });

    test('throws on non-string input', () => {
      expect(() => slugify(null)).toThrow(TypeError);
    });
  });

  describe('truncate', () => {
    test('returns short strings unchanged', () => {
      expect(truncate('hello', 10)).toBe('hello');
    });

    test('truncates and appends default suffix', () => {
      expect(truncate('hello world', 8)).toBe('hello...');
    });

    test('supports a custom suffix', () => {
      expect(truncate('hello world', 6, '…')).toBe('hello…');
    });

    test('throws on non-string input', () => {
      expect(() => truncate(42, 5)).toThrow(TypeError);
    });
  });

  describe('reverse', () => {
    test('reverses characters', () => {
      expect(reverse('abc')).toBe('cba');
    });

    test('throws on non-string input', () => {
      expect(() => reverse([])).toThrow(TypeError);
    });
  });
});
