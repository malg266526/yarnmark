import { getHallColorKey, HallColors } from '@/styles/theme';
import { Room } from './workshopsData';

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
