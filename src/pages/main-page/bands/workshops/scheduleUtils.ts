import { getHallColorKey, HallColors } from '@/styles/theme';
import { Room, WeekDay } from './workshopsData';

export const filterByWeekDay = <Entry extends { weekDay?: WeekDay }>(entries: Entry[], weekDay: WeekDay) =>
  entries.filter((entry) => (entry.weekDay ?? 'saturday') === weekDay);

export const WORKSHOPS_ROOMS: readonly Room[] = [
  'library',
  'bursa1',
  'conference',
  'bursa2',
  'reading_room',
  'forum',
  'skein'
];

export const getRoomColorKey = (room: Room): keyof typeof HallColors => getHallColorKey(WORKSHOPS_ROOMS.indexOf(room));

type TimedEntry = {
  time: string;
};

const MINUTES_PER_HOUR = 60;

const getStartMinutes = (time: string) => {
  const startTime = time.split('-')[0].trim();
  const [hours, minutes] = startTime.split(':').map(Number);

  return hours * MINUTES_PER_HOUR + minutes;
};

export const sortByStartTime = <Entry extends TimedEntry>(entries: Entry[]) =>
  [...entries].sort((first, second) => getStartMinutes(first.time) - getStartMinutes(second.time));

export const groupByRoom = <Entry extends { room: Room }>(entries: Entry[]) =>
  WORKSHOPS_ROOMS.map((room) => ({
    room,
    entries: entries.filter((entry) => entry.room === room)
  })).filter((group) => group.entries.length > 0);
