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
