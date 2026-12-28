import { BackgroundColors, GrayScale, TextColors } from '@/styles/theme';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { Icon } from '@/components/Icon';
import styled from 'styled-components';
import { Typography } from '@/components/Typography';
import { RedesignSpacings } from '@/styles/spacings';
import { RowLayout } from '@/components/RowLayout';
import redMapMarkerIconUrl from '@/assets/figmaIcons/red_map_marker_icon.svg';
import blueTicketsIconUrl from '@/assets/figmaIcons/blue_tickets_icon.svg';
import storeIconUrl from '@/assets/figmaIcons/store_icon.svg';
import { Button } from '@/components/Button';
import { Band } from '@/components/bands/Band';
import mapIcon from '@/assets/figmaIcons/map_icon.svg';
import hamburgerIconUrl from '@/assets/figmaIcons/hamburger_icon.svg';
import { BandsToggles, TicketsToggles } from '@/configs/toggles';
import { EDITION_TITLE_OPTIONS } from '@/configs/fairEditionConfig';
import { TICKETS_URL } from '@/configs/contacts';

const InfoSectionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${RedesignSpacings.md};
`;

const NavigationItems = styled(RowLayout)`
  flex-wrap: wrap;
  row-gap: ${RedesignSpacings.md};
`;

const NavigationItem = styled(Button)`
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

      <NavigationItems $wide $justify="center" $align="flex-start" $gap="xxxl">
        {TicketsToggles.enabled ? (
          <NavigationItem as="a" href={TICKETS_URL} target="_blank" rel="noopener noreferrer">
            {ticketContent}
          </NavigationItem>
        ) : (
          <NavigationItem disabled>{ticketContent}</NavigationItem>
        )}

        {BandsToggles.vendorsEnabled && (
          <NavigationItem as="a" href="/home#vendors">
            <Icon $size="xl" $zIndex={0} $src={storeIconUrl} />
            <Typography $size="sm">{t('vendors', EDITION_TITLE_OPTIONS)}</Typography>
          </NavigationItem>
        )}

        <NavigationItem as="a" href="/home#location">
          <Icon $size="xl" $zIndex={0} $src={redMapMarkerIconUrl} />
          <Typography $size="sm">{t('location.whereToFindUs')}</Typography>
        </NavigationItem>

        {BandsToggles.hallMapEnabled && (
          <NavigationItem as="a" href="/hall" target="_blank" rel="noopener noreferrer">
            <Icon $size="xl" $zIndex={0} $src={mapIcon} />
            <Typography $size="sm">{t('hallMap.title')}</Typography>
          </NavigationItem>
        )}

        {BandsToggles.foodEnabled && (
          <NavigationItem as="a" href="/home#food">
            <Icon $size="xl" $zIndex={0} $src={hamburgerIconUrl} />
            <Typography $size="sm">{t('whereToEat')}</Typography>
          </NavigationItem>
        )}
      </NavigationItems>
    </Band.NarrowColumn>
  );
};
