import assert from 'node:assert/strict';
import test from 'node:test';
import { toRomanNumeral } from '../romanNumeralUtils.ts';

test('toRomanNumeral writes 1 as I', () => {
  assert.equal(toRomanNumeral(1), 'I');
});

test('toRomanNumeral writes 4 as IV', () => {
  assert.equal(toRomanNumeral(4), 'IV');
});

test('toRomanNumeral writes 9 as IX', () => {
  assert.equal(toRomanNumeral(9), 'IX');
});

test('toRomanNumeral writes 14 as XIV', () => {
  assert.equal(toRomanNumeral(14), 'XIV');
});

test('toRomanNumeral writes 2027 as MMXXVII', () => {
  assert.equal(toRomanNumeral(2027), 'MMXXVII');
});
