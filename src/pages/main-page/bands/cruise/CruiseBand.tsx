import shipAvifSrc from '@/assets/images/cruise/ship.avif';
import shipJpgSrc from '@/assets/images/cruise/ship.jpg';
import waterWebpSrc from '@/assets/images/cruise/water.webp';
import waterJpgSrc from '@/assets/images/cruise/water.jpg';
import wineAvifSrc from '@/assets/images/cruise/wine.avif';
import wineWebpSrc from '@/assets/images/cruise/wine.webp';
import wineJpgSrc from '@/assets/images/cruise/wine.jpg';
import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import ticketAvifSrc from '@/assets/images/cruise/ticket.avif';
import ticketWebpSrc from '@/assets/images/cruise/ticket.webp';
import ticketJpgSrc from '@/assets/images/cruise/ticket.jpg';
import { Trans } from 'react-i18next';
import mapWebpSrc from '@/assets/images/cruise/map.webp';
import mapJpgSrc from '@/assets/images/cruise/map.jpg';
import { CruiseMap } from './CruiseMap';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { Typography } from '@/components/Typography';
import { Link } from '@/components/Link';
import { usePhone } from '@/hooks/usePhone';
import { LinkWrapper } from '../../common.styled';
import { CarouselBand } from '../carousel-band/CarouselBand';
import { CarouselBandSlide } from '../carousel-band/CarouselBandSlide';
import { CarouselBandTitle } from '../carousel-band/CarouselBandTitle';
import { BandImage } from '../carousel-band/bandImage';
import { Cruise } from './cruiseData';

type CruiseBandType = {
  id: string;
};

const BACKGROUND: BandImage = { jpg: shipJpgSrc, avif: shipAvifSrc, alt: 'sailing ship' };

export const CruiseBand = ({ id }: CruiseBandType) => {
  const isPhone = usePhone();
  const t = useTypedTranslation();

  const ticketTextSize = isPhone ? 'compact' : 'sm';

  return (
    <CarouselBand id={id} background={BACKGROUND} backgroundFilter="grayscale(0.2) brightness(1.3) contrast(0.8)">
      <CarouselBandSlide image={{ jpg: waterJpgSrc, webp: waterWebpSrc, alt: 'water visible on the ship' }} isIntro>
        <FlexColumnLayout $gap="sm" $padding="none" $align="flex-start">
          <CarouselBandTitle as="h2">{t('cashmereTicketsBand.beautifulCruise')}</CarouselBandTitle>

          <Typography $size="sm">{t('cashmereTicketsBand.invitation')}</Typography>
          <Typography $size="sm">{t('cashmereTicketsBand.ship')}</Typography>
        </FlexColumnLayout>
      </CarouselBandSlide>

      <CarouselBandSlide image={{ jpg: wineJpgSrc, webp: wineWebpSrc, avif: wineAvifSrc, alt: 'glass of wine' }}>
        <FlexColumnLayout $gap="sm" $padding="none" $align="flex-start">
          <CarouselBandTitle>{t('cashmereTicketsBand.prosecco.title')}</CarouselBandTitle>

          <Typography $size="sm">{t('cashmereTicketsBand.prosecco.intro')}</Typography>
          <Typography $size="sm">{t('cashmereTicketsBand.prosecco.description')}</Typography>
        </FlexColumnLayout>
      </CarouselBandSlide>

      <CarouselBandSlide
        image={{ jpg: ticketJpgSrc, webp: ticketWebpSrc, avif: ticketAvifSrc, alt: 'ticket lying around' }}
      >
        <FlexColumnLayout $gap="sm" $padding="none" $align="flex-start">
          <CarouselBandTitle>{t('cashmereTicketsBand.tickets')}</CarouselBandTitle>

          <LinkWrapper>
            <Link target="_blank" to="https://wloczykijki.pl/pl_PL/p/Bilet-wstepu-na-Krakoski-Yarnmark-2025-REJS/3451">
              {t('cashmereTicketsBand.buyTickets')}
            </Link>
          </LinkWrapper>

          <FlexColumnLayout $gap="sm" $padding="none" $align="flex-start">
            <CarouselBandTitle>{t('cashmereTicketsBand.map.price')}:</CarouselBandTitle>
            <Typography $size="md" $weight="bold">
              {t('tickets.priceAmount', { price: Cruise.ticketPrice })}
            </Typography>
            <Typography $size={ticketTextSize}>
              <Trans i18nKey="cashmereTicketsBand.map.priceIncludesYarnmarkTicket" />
            </Typography>
            <Typography $size={ticketTextSize}>
              <Trans i18nKey="cashmereTicketsBand.pleaseBeEarly" />
            </Typography>
          </FlexColumnLayout>
        </FlexColumnLayout>
      </CarouselBandSlide>

      <CarouselBandSlide image={{ jpg: mapJpgSrc, webp: mapWebpSrc, alt: 'map' }}>
        <CruiseMap />
      </CarouselBandSlide>
    </CarouselBand>
  );
};
