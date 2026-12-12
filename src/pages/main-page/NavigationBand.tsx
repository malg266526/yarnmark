import { BackgroundColors, GrayScale, TextColors } from '@/styles/theme';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { Icon, sizeToIconWidth } from '@/components/Icon';
import styled from 'styled-components';
import { Typography } from '@/components/Typography';
import { RedesignSpacings } from '@/styles/spacings';
import { RowLayout } from '@/components/RowLayout';
import redMapMarkerIconUrl from '@/assets/figmaIcons/red_map_marker_icon.svg';
import blueTicketsIconUrl from '@/assets/figmaIcons/blue_tickets_icon.svg';
import storeIconUrl from '@/assets/figmaIcons/store_icon.svg';
import { Button } from '@/components/Button';
import { Icon as IconifyIcon } from '@iconify/react';
import { Band } from '@/components/bands/Band';
import mapIcon from '@/assets/figmaIcons/map_icon.svg';
import { BandsToggles, TicketsToggles } from '@/configs/toggles';
import { TICKETS_URL } from '@/configs/contacts';

const InfoSectionWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  z-index: 1;
  gap: ${RedesignSpacings.md};
`;

const IconButton = styled(Button)`
  max-width: 100px;
  color: ${TextColors.accent};
  text-align: center;

  &:focus-visible {
    outline: 2px solid ${TextColors.accent};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    color: ${GrayScale[600]};
    filter: grayscale(1);
  }
`;

interface NavigationBandProps {
  id: string;
}

export const NavigationBand = ({ id }: NavigationBandProps) => {
  const t = useTypedTranslation();

  const ticketContent = (
    <>
      <Icon $size="xl" $zIndex={0} $src={blueTicketsIconUrl} />
      <Typography $size="sm">{t('tickets.yarnmarkTicket')}</Typography>
    </>
  );

  return (
    <Band.NarrowColumn id={id} size="sm" gap="md" padding="lg" color={BackgroundColors.navigationBand}>
      <InfoSectionWrapper>
        <Typography $size="xl">{t('navigationBand.anotherEdition')}</Typography>

        <Typography $size="md" $weight="regular">
          {t('navigationBand.knittingSaturday')}
        </Typography>
        <Typography $size="md" $weight="regular">
          {t('navigationBand.linksBelow')}
        </Typography>
      </InfoSectionWrapper>

      <RowLayout $wide $justify="center" $gap="xxxl">
        {TicketsToggles.enabled ? (
          <IconButton as="a" href={TICKETS_URL} target="_blank" rel="noopener noreferrer">
            {ticketContent}
          </IconButton>
        ) : (
          <IconButton disabled>{ticketContent}</IconButton>
        )}

        {BandsToggles.vendorsEnabled && (
          <IconButton as="a" href="/home#vendors">
            <Icon $size="xl" $zIndex={0} $src={storeIconUrl} />
            <Typography $size="sm">{t('vendors')}</Typography>
          </IconButton>
        )}

        <IconButton as="a" href="/home#location">
          <Icon $size="xl" $zIndex={0} $src={redMapMarkerIconUrl} />
          <Typography $size="sm">{t('location.whereToFindUs')}</Typography>
        </IconButton>

        {BandsToggles.hallMapEnabled && (
          <IconButton as="a" href="/hall" target="_blank" rel="noopener noreferrer">
            <Icon $size="xl" $zIndex={0} $src={mapIcon} />
            <Typography $size="sm">{t('hallMap.title')}</Typography>
          </IconButton>
        )}

        {BandsToggles.foodEnabled && (
          <IconButton as="a" href="/home#food">
            <IconifyIcon icon="fxemoji:hamburger" width={sizeToIconWidth['xl']}></IconifyIcon>
            <Typography $size="sm">{t('whereToEat')}</Typography>
          </IconButton>
        )}
      </RowLayout>
    </Band.NarrowColumn>
  );
};
