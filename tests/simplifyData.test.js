const assert = require('node:assert/strict');
const { test } = require('node:test');
const { default: simplifyData } = require('../dist/simplification/simplifyData');

const data = [4, -5, 3, 8, 12, 6].map((y, x) => ({ x, y }));

test('returns an empty array for empty input', () => {
  assert.deepEqual(simplifyData([]), []);
});

test('keeps a single point', () => {
  assert.deepEqual(simplifyData([data[0]]), [data[0]]);
});

test('samples points at the given interval', () => {
  assert.deepEqual(simplifyData(data, 2, false), [
    data[0],
    data[2],
    data[4],
    data[5],
  ]);
});

test('keeps the first and last points with a large interval', () => {
  assert.deepEqual(simplifyData(data, 10, false), [data[0], data[5]]);
});

test('keeps off-interval extremes by default and omits them when disabled', () => {
  assert.deepEqual(simplifyData(data, 3), [
    data[0],
    data[1],
    data[3],
    data[4],
    data[5],
  ]);
  assert.deepEqual(simplifyData(data, 3, false), [data[0], data[3], data[5]]);
});

test('leaves the input array and its points unchanged', () => {
  const frozenData = Object.freeze(
    data.map(point => Object.freeze({ ...point }))
  );

  simplifyData(frozenData, 3);

  assert.deepEqual(frozenData, data);
});
