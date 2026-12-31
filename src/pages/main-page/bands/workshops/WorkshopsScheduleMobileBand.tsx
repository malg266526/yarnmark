import styled from 'styled-components';
import { Band } from '@/components/bands/Band';
import { Schedule } from './Schedule';
import { WorkshopsMap } from './WorkshopsMap';
import { Accordion } from '@/components/accordion/Accordion';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { Spacing } from '@/styles/spacings';
import { BackgroundColors } from '@/styles/theme';

type WorkshopsBandType = {
  id: string;
};

const AccordionsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${Spacing.md};
  width: 100%;
`;

const CenteredWrapper = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
`;

export const WorkshopsScheduleMobileBand = ({ id }: WorkshopsBandType) => {
  const t = useTypedTranslation();

  return (
    <Band.Empty id={id} padding="xs" overflow="scroll" color={BackgroundColors.ticketBand}>
      <AccordionsWrapper>
        <Accordion title={t('workshops.scheduleTitle')}>
          <Schedule />
        </Accordion>

        <Accordion title={t('workshops.mapTitle')}>
          <CenteredWrapper>
            <WorkshopsMap width={400} />
          </CenteredWrapper>
        </Accordion>
      </AccordionsWrapper>
    </Band.Empty>
  );
};
