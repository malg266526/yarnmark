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
import { TICKETS_URL, GOOGLE_MAPS_URL } from '@/configs/contacts';
import { BandsToggles, TicketsToggles } from '@/configs/toggles';
import { FairEdition } from '@/configs/fairEditionConfig';

const InfoColumn = styled(FlexColumnLayout)`
  text-align: center;
`;

const BlockColumn = styled(FlexColumnLayout)`
  color: inherit;
  text-decoration: none;

  &:focus-visible {
    outline: 2px solid ${TextColors.accent};
    outline-offset: 2px;
  }
`;

const TicketsColumn = styled(BlockColumn)<{ $disabled: boolean }>`
  ${({ $disabled }) =>
    $disabled &&
    css`
      cursor: not-allowed;
      color: ${GrayScale[600]};
      filter: grayscale(1);
    `}
`;

const Accent = styled.span`
  color: ${TextColors.accent};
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

        <BlockColumn as="a" href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer" $gap="xs" $padding="none">
          <Icon $size="lg" $zIndex={0} $src={redMapMarkerIconUrl} />
          <Typography $size="sm">{t('welcomeBand.where')}</Typography>
          <Typography $size="sm">
            <Trans i18nKey="location.findUsOnMaps" components={[<Accent key="google_maps" />]} />
          </Typography>
        </BlockColumn>

        <TicketsColumn
          as={TicketsToggles.enabled ? 'a' : 'div'}
          href={TicketsToggles.enabled ? TICKETS_URL : undefined}
          target={TicketsToggles.enabled ? '_blank' : undefined}
          rel={TicketsToggles.enabled ? 'noreferrer' : undefined}
          $gap="xs"
          $padding="none"
          $disabled={!TicketsToggles.enabled}
        >
          <Icon $size="lg" $zIndex={0} $src={blueTicketsIconUrl} />
          <Typography $size="sm">
            <Trans
              i18nKey="tickets.buyTicketsAndWorkshops"
              components={[TicketsToggles.enabled ? <Accent key="tickets_url" /> : <span key="tickets_url" />]}
            />
          </Typography>
        </TicketsColumn>

        {BandsToggles.hallMapEnabled && (
          <BlockColumn as="a" href="/hall" $gap="xs" $padding="none">
            <Icon $size="lg" $zIndex={0} $src={mapIcon} />
            <Typography $size="sm" $color={TextColors.accent}>
              {t('hallMap.title')}
            </Typography>
          </BlockColumn>
        )}
      </InfoColumn>
    </Band.NarrowColumn>
  );
};
