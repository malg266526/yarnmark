import { Band } from '@/components/bands/Band';
import { BackgroundColors } from '@/styles/theme';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { MultiCarousel } from '@/components/carousels/MultiCarousel';
import { WorkshopsConfig } from './workshopsData';
import { RibbonCard } from './cards/RibbonCard';
import { WorkshopModal } from './WorkshopModal';
import { useWorkshopsModal } from './useWorkshopsModal';
import { BandsToggles } from '@/configs/toggles';
import { EDITION_TITLE_OPTIONS } from '@/configs/fairEditionConfig';
import { ScheduleMapSection } from './ScheduleMapSection';

type WorkshopsBandType = {
  id: string;
};

export const WorkshopsDesktopBand = ({ id }: WorkshopsBandType) => {
  const t = useTypedTranslation();

  const { isModalOpen, currentWorkshop, toggleModal, close } = useWorkshopsModal();

  return (
    <Band.CenteredColumn id={id} size="lg" gap="xl" padding="xl" color={BackgroundColors.workshopsBand}>
      <Band.Title>{t('workshops.title', EDITION_TITLE_OPTIONS)}</Band.Title>

      {BandsToggles.workshopsScheduleEnabled && <ScheduleMapSection />}

      <MultiCarousel
        items={WorkshopsConfig.map((workshop, index) => (
          <RibbonCard key={`mirrorsRoom_${index}`} workshop={workshop} onClick={toggleModal} />
        ))}
      />

      <WorkshopModal isOpen={isModalOpen} close={close} workshop={currentWorkshop} />
    </Band.CenteredColumn>
  );
};
