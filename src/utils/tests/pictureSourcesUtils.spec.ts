import { expect, test } from 'vitest';
import { sortPictureSources } from '../pictureSourcesUtils.ts';

const webp = { type: 'image/webp', url: 'a.webp' };
const avif = { type: 'image/avif', url: 'a.avif' };

test('sortPictureSources puts avif before webp when webp comes first', () => {
  expect(sortPictureSources([webp, avif])).toEqual([avif, webp]);
});

test('sortPictureSources keeps avif first when it already is first', () => {
  expect(sortPictureSources([avif, webp])).toEqual([avif, webp]);
});

test('sortPictureSources keeps avif and webp before other types and preserves their relative order', () => {
  const gif = { type: 'image/gif', url: 'a.gif' };
  const png = { type: 'image/png', url: 'a.png' };

  expect(sortPictureSources([gif, webp, png, avif])).toEqual([avif, webp, gif, png]);
});

test('sortPictureSources is stable for sources of the same type', () => {
  const secondAvif = { type: 'image/avif', url: 'second.avif' };
  const firstAvif = { type: 'image/avif', url: 'first.avif' };

  expect(sortPictureSources([secondAvif, firstAvif])).toEqual([secondAvif, firstAvif]);
});

test('sortPictureSources returns a new array and leaves the input untouched', () => {
  const sources = [webp, avif];

  const result = sortPictureSources(sources);

  expect(result).not.toBe(sources);
  expect(sources).toEqual([webp, avif]);
});

test('sortPictureSources handles an empty list', () => {
  expect(sortPictureSources([])).toEqual([]);
});
