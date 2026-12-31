import { Band } from '@/components/bands/Band';
import { BackgroundColors } from '@/styles/theme';
import { ScheduleMapSection } from './ScheduleMapSection';

type WorkshopsBandType = {
  id: string;
};

export const WorkshopsScheduleMobileBand = ({ id }: WorkshopsBandType) => {
  return (
    <Band.Empty id={id} padding="xs" overflow="scroll" color={BackgroundColors.ticketBand}>
      <ScheduleMapSection />
    </Band.Empty>
  );
};
