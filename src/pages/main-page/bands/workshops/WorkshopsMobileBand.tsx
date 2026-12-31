import styled from 'styled-components';
import { Band } from '@/components/bands/Band';
import { WorkshopsMobileSchedule } from './WorkshopsMobileSchedule';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { EDITION_TITLE_OPTIONS } from '@/configs/fairEditionConfig';

const WorkshopsPhoneSection = styled.div`
  width: 100%;
`;

interface WorkshopsMobileBandProps {
  id: string;
}

export const WorkshopsMobileBand = ({ id }: WorkshopsMobileBandProps) => {
  const t = useTypedTranslation();

  return (
    <WorkshopsPhoneSection id={id}>
      <Band.SecondaryTitle>{t('workshops.title', EDITION_TITLE_OPTIONS)}</Band.SecondaryTitle>

      <Band.Empty id={`${id}List`} padding="xs" color="white">
        <WorkshopsMobileSchedule />
      </Band.Empty>
    </WorkshopsPhoneSection>
  );
};
