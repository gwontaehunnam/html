'use strict';

const { isEmail, isUrl, isEmpty } = require('../src/validators');

describe('validators', () => {
  describe('isEmail', () => {
    test('accepts valid addresses', () => {
      expect(isEmail('user@example.com')).toBe(true);
      expect(isEmail('  first.last@sub.domain.io  ')).toBe(true);
    });

    test('rejects invalid addresses', () => {
      expect(isEmail('not-an-email')).toBe(false);
      expect(isEmail('missing@domain')).toBe(false);
      expect(isEmail('@nolocal.com')).toBe(false);
      expect(isEmail('spaces in@email.com')).toBe(false);
    });

    test('rejects non-string input', () => {
      expect(isEmail(123)).toBe(false);
      expect(isEmail(null)).toBe(false);
    });
  });

  describe('isUrl', () => {
    test('accepts http and https URLs', () => {
      expect(isUrl('http://example.com')).toBe(true);
      expect(isUrl('https://example.com/path?q=1')).toBe(true);
    });

    test('rejects non-http(s) protocols', () => {
      expect(isUrl('ftp://example.com')).toBe(false);
      expect(isUrl('mailto:user@example.com')).toBe(false);
    });

    test('rejects malformed URLs', () => {
      expect(isUrl('not a url')).toBe(false);
    });

    test('rejects non-string input', () => {
      expect(isUrl(42)).toBe(false);
    });
  });

  describe('isEmpty', () => {
    test('treats null and undefined as empty', () => {
      expect(isEmpty(null)).toBe(true);
      expect(isEmpty(undefined)).toBe(true);
    });

    test('handles strings and arrays', () => {
      expect(isEmpty('')).toBe(true);
      expect(isEmpty('x')).toBe(false);
      expect(isEmpty([])).toBe(true);
      expect(isEmpty([1])).toBe(false);
    });

    test('handles plain objects', () => {
      expect(isEmpty({})).toBe(true);
      expect(isEmpty({ a: 1 })).toBe(false);
    });

    test('treats non-empty primitives as non-empty', () => {
      expect(isEmpty(0)).toBe(false);
      expect(isEmpty(false)).toBe(false);
    });
  });
});
