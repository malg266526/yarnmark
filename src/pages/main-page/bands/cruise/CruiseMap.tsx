import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { Typography } from '@/components/Typography';
import { Cruise } from './cruiseData';
import { CarouselBandTitle } from '../carousel-band/CarouselBandTitle';

export const CruiseMap = () => {
  const t = useTypedTranslation();

  return (
    <FlexColumnLayout $gap="sm" $padding="none" $align="flex-start">
      <CarouselBandTitle>{t('cashmereTicketsBand.map.startAndStop')}</CarouselBandTitle>

      <FlexColumnLayout $gap="sm" $padding="none" $align="flex-start">
        <Typography $size="sm">{Cruise.startPlace.name}</Typography>
        <Typography $size="sm">{Cruise.startPlace.address}</Typography>
      </FlexColumnLayout>

      <FlexColumnLayout $gap="sm" $padding="none" $align="flex-start">
        <CarouselBandTitle>{t('cashmereTicketsBand.map.time')}</CarouselBandTitle>
        <Typography $size="sm">
          {Cruise.startTime} – {Cruise.endTime}
        </Typography>
      </FlexColumnLayout>

      <FlexColumnLayout $gap="sm" $padding="none" $align="flex-start">
        <CarouselBandTitle as="h2">{t('cashmereTicketsBand.map.route')}</CarouselBandTitle>
        <a href="https://rejsy.krakow.pl/bielany-i-kazimierz/" target="_blank" rel="noreferrer">
          Bielany - Kazimierz
        </a>
      </FlexColumnLayout>
    </FlexColumnLayout>
  );
};
