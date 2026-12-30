import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { Trans } from 'react-i18next';
import { AfterPartySection } from './AfterPartySection';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { Typography } from '@/components/Typography';
import { usePhone } from '@/hooks/usePhone';
import { Link } from '@/components/Link';
import { LinkWrapper } from '../../common.styled';
import tapsJpgSrc from '@/assets/images/after/taps_wide.jpg';
import tapsAvifSrc from '@/assets/images/after/taps_wide.avif';
import tapsWebpSrc from '@/assets/images/after/taps_wide.webp';
import hopJpgSrc from '@/assets/images/after/hop.jpg';
import hopAvifSrc from '@/assets/images/after/hop.avif';
import hopWebpSrc from '@/assets/images/after/hop.webp';
import krakowJpgSrc from '@/assets/images/after/krakow.jpg';
import krakowAvifSrc from '@/assets/images/after/krakow.avif';
import krakowWebpSrc from '@/assets/images/after/krakow.webp';
import ticketJpgSrc from '@/assets/images/after/entry-ticket.jpg';
import ticketAvifSrc from '@/assets/images/after/entry-ticket.avif';
import ticketWebpSrc from '@/assets/images/after/entry-ticket.webp';
import raveJpgSrc from '@/assets/images/after/rave2.jpg';
import raveAvifSrc from '@/assets/images/after/rave2.avif';
import raveWebpSrc from '@/assets/images/after/rave2.webp';
import { TICKETS_URL } from '@/configs/contacts';
import { TicketsToggles } from '@/configs/toggles';
import styled from 'styled-components';
import { CarouselBand } from '../carousel-band/CarouselBand';
import { CarouselBandSlide } from '../carousel-band/CarouselBandSlide';
import { CarouselBandTitle } from '../carousel-band/CarouselBandTitle';
import { BandImage } from '../carousel-band/bandImage';
import { AfterParty } from './afterData';

type CruiseBandType = {
  id: string;
};

const BACKGROUND: BandImage = { jpg: tapsJpgSrc, webp: tapsWebpSrc, avif: tapsAvifSrc, alt: 'taps' };

const ScrollableContent = styled(FlexColumnLayout)`
  overflow-y: auto;
  height: 100%;
  flex-wrap: nowrap;
  justify-content: flex-start;
`;

const StyledLinkWrapper = styled(LinkWrapper)`
  margin-left: 0;
`;

export const AfterBand = ({ id }: CruiseBandType) => {
  const isPhone = usePhone();
  const t = useTypedTranslation();

  const ticketGap = isPhone ? 'xs' : 'sm';
  const ticketTextSize = isPhone ? 'compact' : 'sm';

  return (
    <CarouselBand id={id} background={BACKGROUND} backgroundFilter="grayscale(0.1) brightness(1.3) contrast(0.8)">
      <CarouselBandSlide image={{ jpg: hopJpgSrc, webp: hopWebpSrc, avif: hopAvifSrc, alt: 'hop' }} isIntro isLazy>
        <ScrollableContent $gap="sm" $padding="none" $align="flex-start">
          <CarouselBandTitle as="h2">{t('after.title')}</CarouselBandTitle>

          <Typography $size="sm">
            <Trans>{t('after.invitation')}</Trans>
          </Typography>
        </ScrollableContent>
      </CarouselBandSlide>

      <CarouselBandSlide image={{ jpg: krakowJpgSrc, webp: krakowWebpSrc, avif: krakowAvifSrc, alt: 'krakow' }} isLazy>
        <ScrollableContent $gap="sm" $padding="none" $align="flex-start">
          <CarouselBandTitle>{t('after.location')}</CarouselBandTitle>

          <Typography $size="sm">{t('after.addressFull')}</Typography>

          <Typography $size="sm">{t('after.hob')}</Typography>
          <Typography $size="sm">{t('after.closeToMainStation')}</Typography>

          <CarouselBandTitle>{t('after.startTime')}</CarouselBandTitle>

          <Typography $size="sm">{t('after.timeDetails')}</Typography>
        </ScrollableContent>
      </CarouselBandSlide>

      <CarouselBandSlide image={{ jpg: ticketJpgSrc, webp: ticketWebpSrc, avif: ticketAvifSrc, alt: 'ticket' }} isLazy>
        <ScrollableContent $gap={ticketGap} $padding="none" $align="flex-start">
          <CarouselBandTitle>{t('cashmereTicketsBand.tickets')}</CarouselBandTitle>

          <StyledLinkWrapper>
            <Link disabled={!TicketsToggles.afterTickets} target="_blank" to={TICKETS_URL}>
              {t('cashmereTicketsBand.buyTickets')}
            </Link>
          </StyledLinkWrapper>

          <FlexColumnLayout $gap={ticketGap} $padding="none" $align="flex-start">
            <CarouselBandTitle>{t('cashmereTicketsBand.map.price')}:</CarouselBandTitle>
            <Typography $size="md" $weight="bold">
              {t('tickets.priceAmount', { price: AfterParty.ticketPrice })}
            </Typography>
            <Typography $size={ticketTextSize}>
              <Trans i18nKey="after.priceIncluded" />
            </Typography>
            <Typography $size={ticketTextSize}>
              <Trans i18nKey="after.token" />
            </Typography>
            <Typography $size={ticketTextSize} $weight="bold">
              {t('after.onlyAdults')}
            </Typography>
          </FlexColumnLayout>
        </ScrollableContent>
      </CarouselBandSlide>

      <CarouselBandSlide image={{ jpg: raveJpgSrc, webp: raveWebpSrc, avif: raveAvifSrc, alt: 'rave' }} isLazy>
        <AfterPartySection />
      </CarouselBandSlide>
    </CarouselBand>
  );
};
