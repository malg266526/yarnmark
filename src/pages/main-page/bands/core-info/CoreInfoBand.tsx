import { Typography } from '@/components/Typography';
import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { Trans } from 'react-i18next';
import { Icon } from '@/components/Icon';
import redMapMarkerIconUrl from '@/assets/figmaIcons/red_map_marker_icon.svg';
import blueTicketsIconUrl from '@/assets/figmaIcons/blue_tickets_icon.svg';
import calendarIconUrl from '@/assets/figmaIcons/calendar_icon.svg';
import styled, { css } from 'styled-components';
import { GrayScale, TextColors } from '@/styles/theme';
import { Band } from '@/components/bands/Band';
import mapIcon from '@/assets/figmaIcons/map_icon.svg';

import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { TICKETS_URL } from '@/configs/contacts';
import { BandsToggles, TicketsToggles } from '@/configs/toggles';
import { FairEdition } from '@/configs/fairEditionConfig';

const InfoColumn = styled(FlexColumnLayout)`
  text-align: center;
`;

const TicketsColumn = styled(FlexColumnLayout)<{ $disabled: boolean }>`
  ${({ $disabled }) =>
    $disabled &&
    css`
      cursor: not-allowed;
      color: ${GrayScale[600]};
      filter: grayscale(1);
    `}
`;

const Link = styled.a`
  color: ${TextColors.accent};
  text-decoration: none;
`;

interface CoreInfoBandProps {
  id: string;
}

export const CoreInfoBand = ({ id }: CoreInfoBandProps) => {
  const t = useTypedTranslation();

  return (
    <Band.NarrowColumn id={id} color={GrayScale[50]} size="lg">
      <InfoColumn $align="center" $padding="none" $gap="lg">
        <FlexColumnLayout $gap="xs" $padding="none">
          <Icon $size="lg" $zIndex={0} $src={calendarIconUrl} />
          <Typography $size="sm">{t('navigationBand.when', { date: FairEdition.upcomingEditionDate })}</Typography>
        </FlexColumnLayout>

        <FlexColumnLayout $gap="xs" $padding="none">
          <Icon $size="lg" $zIndex={0} $src={redMapMarkerIconUrl} />
          <Typography $size="sm">Hala 100-lecia KS Cracovia</Typography>
          <Typography $size="sm">
            <Trans
              i18nKey="location.findUsOnMaps"
              components={[
                <Link
                  key="google_maps"
                  target="_blank"
                  href="https://www.google.pl/maps/place/Hala+100-lecia+KS+Cracovia+wraz+z+Centrum+Sportu+Niepe%C5%82nosprawnych/@50.0570728,19.9078517,17z/data=!3m1!4b1!4m6!3m5!1s0x47165bdbabf291a1:0x3a0607d5947b7ef2!8m2!3d50.0570694!4d19.9104266!16s%2Fg%2F11f5t43046?entry=ttu"
                  rel="noreferrer"
                />
              ]}
            />
          </Typography>
        </FlexColumnLayout>

        <TicketsColumn $gap="xs" $padding="none" $disabled={!TicketsToggles.enabled}>
          <Icon $size="lg" $zIndex={0} $src={blueTicketsIconUrl} />
          <Typography $size="sm">
            <Trans
              i18nKey="tickets.buyTicketsAndWorkshops"
              components={[
                TicketsToggles.enabled ? (
                  <Link key="tickets_url" target="_blank" href={TICKETS_URL} aria-label="tickets" />
                ) : (
                  <span key="tickets_url" />
                )
              ]}
            />
          </Typography>
        </TicketsColumn>

        {BandsToggles.hallMapEnabled && (
          <FlexColumnLayout $gap="xs" $padding="none">
            <Icon $size="lg" $zIndex={0} $src={mapIcon} />
            <Link href="/hall">
              <Typography $size="sm">{t('hallMap.title')}</Typography>
            </Link>
          </FlexColumnLayout>
        )}
      </InfoColumn>
    </Band.NarrowColumn>
  );
};
