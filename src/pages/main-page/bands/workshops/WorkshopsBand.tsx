import { Band } from '@/components/bands/Band';
import { BackgroundColors } from '@/styles/theme';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { BandsToggles } from '@/configs/toggles';
import { EDITION_TITLE_OPTIONS } from '@/configs/fairEditionConfig';
import { ScheduleMapSection } from './sections/ScheduleMapSection';
import { WorkshopListSection } from './sections/WorkshopListSection';

type WorkshopsBandProps = {
  id: string;
};

export const WorkshopsBand = ({ id }: WorkshopsBandProps) => {
  const t = useTypedTranslation();

  return (
    <Band.CenteredColumn id={id} size="lg" gap="xl" padding="xl" color={BackgroundColors.workshopsBand}>
      <Band.Title>{t('workshops.title', EDITION_TITLE_OPTIONS)}</Band.Title>

      {BandsToggles.workshopsScheduleEnabled && <ScheduleMapSection />}

      <WorkshopListSection />
    </Band.CenteredColumn>
  );
};
