import { WorkshopsConfig } from './workshopsData';
import { MobileRibbonCard } from './cards/MobileRibbonCard';
import styled from 'styled-components';
import { Spacing } from '@/styles/spacings';

const Container = styled.div`
  display: flex;
  flex-direction: column;

  width: 100%;
  height: 530px;

  overflow-y: scroll;

  gap: ${Spacing.md};
  padding: ${Spacing.sm} ${Spacing.xs};
`;

export const WorkshopsMobileSchedule = () => {
  return (
    <Container>
      {WorkshopsConfig.map((workshop, index) => (
        <MobileRibbonCard key={`mirrorsRoom_${index}`} workshop={workshop} />
      ))}
    </Container>
  );
};
