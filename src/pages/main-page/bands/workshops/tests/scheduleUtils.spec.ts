import { expect, test } from 'vitest';
import { sortByStartTime } from '../scheduleUtils.ts';

test('sortByStartTime puts the earlier hour first', () => {
  expect(sortByStartTime([{ time: '14:00 - 16:00' }, { time: '11:00 - 13:00' }])).toEqual([
    { time: '11:00 - 13:00' },
    { time: '14:00 - 16:00' }
  ]);
});

test('sortByStartTime puts 9:00 before 10:00', () => {
  expect(sortByStartTime([{ time: '10:00 - 12:00' }, { time: '9:00 - 12:00' }])).toEqual([
    { time: '9:00 - 12:00' },
    { time: '10:00 - 12:00' }
  ]);
});

test('sortByStartTime compares minutes within the same hour', () => {
  expect(sortByStartTime([{ time: '10:30 - 12:00' }, { time: '10:00 - 12:00' }])).toEqual([
    { time: '10:00 - 12:00' },
    { time: '10:30 - 12:00' }
  ]);
});

test('sortByStartTime ignores the end time', () => {
  expect(sortByStartTime([{ time: '11:00 - 12:00' }, { time: '10:00 - 18:00' }])).toEqual([
    { time: '10:00 - 18:00' },
    { time: '11:00 - 12:00' }
  ]);
});

test('sortByStartTime leaves the input untouched', () => {
  const entries = [{ time: '14:00' }, { time: '11:00' }];

  sortByStartTime(entries);

  expect(entries).toEqual([{ time: '14:00' }, { time: '11:00' }]);
});
