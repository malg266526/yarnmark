import styled from 'styled-components';
import { Spacing } from '@/styles/spacings';
import { Band } from '@/components/bands/Band';
import { BackgroundColors } from '@/styles/theme';
import { Accordion } from '@/components/accordion/Accordion';
import { usePhone } from '@/hooks/usePhone';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { ScheduleTable } from './ScheduleTable';
import { WorkshopsRoomMap } from './WorkshopsRoomMap';

const AccordionsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${Spacing.md};
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
`;

type ScheduleMapSectionProps = {
  id?: string;
};

export const ScheduleMapSection = ({ id }: ScheduleMapSectionProps) => {
  const t = useTypedTranslation();
  const isPhone = usePhone();

  const accordions = (
    <AccordionsWrapper>
      <Accordion title={t('workshops.scheduleTitle')}>
        <ScheduleTable />
      </Accordion>

      <Accordion title={t('workshops.mapTitle')}>
        <WorkshopsRoomMap />
      </Accordion>
    </AccordionsWrapper>
  );

  if (isPhone && id) {
    return (
      <Band.Empty id={id} padding="xs" overflow="scroll" color={BackgroundColors.ticketBand}>
        {accordions}
      </Band.Empty>
    );
  }

  return accordions;
};
