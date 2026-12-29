import { expect, test } from 'vitest';
import { groupPatternsByEdition, toChronologicalEditions } from '../patternsUtils.ts';

test('groupPatternsByEdition groups patterns by edition year in ascending order', () => {
  const patterns = [
    { id: 'c', editionYear: 2026 },
    { id: 'a', editionYear: 2025 },
    { id: 'b', editionYear: 2025 }
  ];

  expect(groupPatternsByEdition(patterns)).toEqual([
    { year: 2025, patterns: [patterns[1], patterns[2]] },
    { year: 2026, patterns: [patterns[0]] }
  ]);
});

test('groupPatternsByEdition returns an empty list for no patterns', () => {
  expect(groupPatternsByEdition([])).toEqual([]);
});

test('toChronologicalEditions orders year groups by ascending year', () => {
  const pattern2026 = { editionYear: 2026 };
  const pattern2024 = { editionYear: 2024 };
  const groups = new Map([
    [2026, [pattern2026]],
    [2024, [pattern2024]]
  ]);

  expect(toChronologicalEditions(groups)).toEqual([
    { year: 2024, patterns: [pattern2024] },
    { year: 2026, patterns: [pattern2026] }
  ]);
});

test('toChronologicalEditions returns an empty list for no groups', () => {
  expect(toChronologicalEditions(new Map())).toEqual([]);
});
