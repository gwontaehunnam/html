'use strict';

const { unique, chunk, flatten, groupBy } = require('../src/arrayUtils');

describe('arrayUtils', () => {
  describe('unique', () => {
    test('removes duplicates while preserving order', () => {
      expect(unique([1, 2, 2, 3, 1])).toEqual([1, 2, 3]);
    });

    test('returns an empty array unchanged', () => {
      expect(unique([])).toEqual([]);
    });

    test('handles mixed types', () => {
      expect(unique(['a', 'a', 1, 1, true])).toEqual(['a', 1, true]);
    });

    test('throws on non-array input', () => {
      expect(() => unique('nope')).toThrow(TypeError);
    });
  });

  describe('chunk', () => {
    test('splits into equal chunks', () => {
      expect(chunk([1, 2, 3, 4], 2)).toEqual([
        [1, 2],
        [3, 4],
      ]);
    });

    test('handles a remainder chunk', () => {
      expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    });

    test('returns empty array for empty input', () => {
      expect(chunk([], 3)).toEqual([]);
    });

    test('throws on non-array input', () => {
      expect(() => chunk('nope', 2)).toThrow(TypeError);
    });

    test('throws when size is not a positive integer', () => {
      expect(() => chunk([1, 2], 0)).toThrow(RangeError);
      expect(() => chunk([1, 2], -1)).toThrow(RangeError);
      expect(() => chunk([1, 2], 1.5)).toThrow(RangeError);
    });
  });

  describe('flatten', () => {
    test('flattens one level deep', () => {
      expect(flatten([1, [2, 3], 4])).toEqual([1, 2, 3, 4]);
    });

    test('leaves already-flat arrays unchanged', () => {
      expect(flatten([1, 2, 3])).toEqual([1, 2, 3]);
    });

    test('only flattens a single level', () => {
      expect(flatten([1, [2, [3, 4]]])).toEqual([1, 2, [3, 4]]);
    });

    test('throws on non-array input', () => {
      expect(() => flatten(42)).toThrow(TypeError);
    });
  });

  describe('groupBy', () => {
    test('groups items by key function', () => {
      const result = groupBy([1, 2, 3, 4], (n) => (n % 2 === 0 ? 'even' : 'odd'));
      expect(result).toEqual({ odd: [1, 3], even: [2, 4] });
    });

    test('groups objects by a property', () => {
      const data = [
        { type: 'a', v: 1 },
        { type: 'b', v: 2 },
        { type: 'a', v: 3 },
      ];
      expect(groupBy(data, (item) => item.type)).toEqual({
        a: [
          { type: 'a', v: 1 },
          { type: 'a', v: 3 },
        ],
        b: [{ type: 'b', v: 2 }],
      });
    });

    test('returns empty object for empty array', () => {
      expect(groupBy([], (x) => x)).toEqual({});
    });

    test('throws on non-array input', () => {
      expect(() => groupBy('nope', (x) => x)).toThrow(TypeError);
    });

    test('throws when keyFn is not a function', () => {
      expect(() => groupBy([1, 2], 'notFn')).toThrow(TypeError);
    });
  });
});
