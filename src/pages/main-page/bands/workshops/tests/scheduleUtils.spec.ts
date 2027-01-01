import { expect, test } from 'vitest';
import { sortByStartTime, filterByWeekDay, WORKSHOPS_ROOMS, getRoomColorKey } from '../scheduleUtils.ts';

test('filterByWeekDay treats entries without a day as saturday', () => {
  const entries = [{ time: '11:00' }, { time: '12:00', weekDay: 'sunday' as const }, { time: '9:00' }];

  expect(filterByWeekDay(entries, 'saturday')).toEqual([{ time: '11:00' }, { time: '9:00' }]);
  expect(filterByWeekDay(entries, 'sunday')).toEqual([{ time: '12:00', weekDay: 'sunday' as const }]);
});

test('filterByWeekDay leaves the input untouched', () => {
  const entries = [{ time: '11:00' }, { time: '12:00', weekDay: 'sunday' as const }];

  filterByWeekDay(entries, 'sunday');

  expect(entries).toEqual([{ time: '11:00' }, { time: '12:00', weekDay: 'sunday' as const }]);
});

test('WORKSHOPS_ROOMS lists the rooms in schedule column order', () => {
  expect(WORKSHOPS_ROOMS).toEqual(['library', 'bursa1', 'conference', 'bursa2', 'reading_room', 'forum', 'skein']);
});

test('getRoomColorKey gives each room one color that cycles the four-color palette', () => {
  expect(WORKSHOPS_ROOMS.map(getRoomColorKey)).toEqual([100, 200, 300, 400, 100, 200, 300]);
});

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
