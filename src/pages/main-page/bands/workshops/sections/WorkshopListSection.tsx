import styled from 'styled-components';
import { Band } from '@/components/bands/Band';
import { Spacing } from '@/styles/spacings';
import { usePhone } from '@/hooks/usePhone';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { MultiCarousel } from '@/components/carousels/MultiCarousel';
import { EDITION_TITLE_OPTIONS } from '@/configs/fairEditionConfig';
import { WorkshopsConfig } from '../workshopsData';
import { WorkshopCard } from '../cards/WorkshopCard';
import { MobileWorkshopCard } from '../cards/MobileWorkshopCard';
import { WorkshopDrawer } from '../WorkshopDrawer';
import { useWorkshopsDrawer } from '../useWorkshopsDrawer';

const WorkshopsPhoneSection = styled.div`
  width: 100%;
`;

const CardsScrollContainer = styled.div`
  display: flex;
  flex-direction: column;

  width: 100%;
  height: 530px;

  overflow-y: scroll;

  gap: ${Spacing.md};
  padding: ${Spacing.sm} ${Spacing.xs};
`;

type WorkshopListSectionProps = {
  id?: string;
};

export const WorkshopListSection = ({ id }: WorkshopListSectionProps) => {
  const t = useTypedTranslation();
  const isPhone = usePhone();

  const { isOpen, currentWorkshop, toggleDrawer, close } = useWorkshopsDrawer();

  if (isPhone) {
    return (
      <WorkshopsPhoneSection id={id}>
        <Band.SecondaryTitle>{t('workshops.title', EDITION_TITLE_OPTIONS)}</Band.SecondaryTitle>

        <Band.Empty id={`${id}List`} padding="xs" color="white">
          <CardsScrollContainer>
            {WorkshopsConfig.map((workshop, index) => (
              <MobileWorkshopCard key={`mirrorsRoom_${index}`} workshop={workshop} />
            ))}
          </CardsScrollContainer>
        </Band.Empty>
      </WorkshopsPhoneSection>
    );
  }

  return (
    <>
      <MultiCarousel
        items={WorkshopsConfig.map((workshop, index) => (
          <WorkshopCard key={`mirrorsRoom_${index}`} workshop={workshop} onClick={toggleDrawer} />
        ))}
      />

      <WorkshopDrawer isOpen={isOpen} close={close} workshop={currentWorkshop} />
    </>
  );
};
