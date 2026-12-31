import styled from 'styled-components';
import { Spacing } from '@/styles/spacings';
import { Accordion } from '@/components/accordion/Accordion';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { Schedule } from './Schedule';
import { WorkshopsMap } from './WorkshopsMap';

const AccordionsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${Spacing.md};
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
`;

export const ScheduleMapSection = () => {
  const t = useTypedTranslation();

  return (
    <AccordionsWrapper>
      <Accordion title={t('workshops.scheduleTitle')}>
        <Schedule />
      </Accordion>

      <Accordion title={t('workshops.mapTitle')}>
        <WorkshopsMap />
      </Accordion>
    </AccordionsWrapper>
  );
};
