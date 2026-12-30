import styled from 'styled-components';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { Typography } from '@/components/Typography';
import { Cruise } from './cruiseData';
import { CarouselBandTitle } from '../carousel-band/CarouselBandTitle';

const RouteLink = styled.a`
  display: flex;
  align-items: center;
  min-height: 24px;
`;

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
        <RouteLink href="https://rejsy.krakow.pl/bielany-i-kazimierz/" target="_blank" rel="noreferrer">
          Bielany - Kazimierz
        </RouteLink>
      </FlexColumnLayout>
    </FlexColumnLayout>
  );
};
