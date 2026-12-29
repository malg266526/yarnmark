import { Typography } from '@/components/Typography';
import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { Trans } from 'react-i18next';
import redMapMarkerIconUrl from '@/assets/figmaIcons/red_map_marker_icon.svg';
import blueTicketsIconUrl from '@/assets/figmaIcons/blue_tickets_icon.svg';
import calendarIconUrl from '@/assets/figmaIcons/calendar_icon.svg';
import styled from 'styled-components';
import { GrayScale, TextColors } from '@/styles/theme';
import { Band } from '@/components/bands/Band';
import mapIcon from '@/assets/figmaIcons/map_icon.svg';
import { InfoBlock } from './InfoBlock';

import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { TICKETS_URL, GOOGLE_MAPS_URL } from '@/configs/contacts';
import { BandsToggles, TicketsToggles } from '@/configs/toggles';
import { FairEdition } from '@/configs/fairEditionConfig';

const InfoColumn = styled(FlexColumnLayout)`
  text-align: center;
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
        <InfoBlock icon={calendarIconUrl}>
          <Typography $size="sm">{t('navigationBand.when', { date: FairEdition.upcomingEditionDate })}</Typography>
        </InfoBlock>

        <InfoBlock icon={redMapMarkerIconUrl} href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer">
          <Typography $size="sm">{t('welcomeBand.where')}</Typography>
          <Typography $size="sm">
            <Trans i18nKey="location.findUsOnMaps" components={[<Accent key="google_maps" />]} />
          </Typography>
        </InfoBlock>

        <InfoBlock
          icon={blueTicketsIconUrl}
          href={TicketsToggles.enabled ? TICKETS_URL : undefined}
          target={TicketsToggles.enabled ? '_blank' : undefined}
          rel={TicketsToggles.enabled ? 'noreferrer' : undefined}
          disabled={!TicketsToggles.enabled}
        >
          <Typography $size="sm">
            <Trans
              i18nKey="tickets.buyTicketsAndWorkshops"
              components={[TicketsToggles.enabled ? <Accent key="tickets_url" /> : <span key="tickets_url" />]}
            />
          </Typography>
        </InfoBlock>

        {BandsToggles.hallMapEnabled && (
          <InfoBlock icon={mapIcon} href="/hall">
            <Typography $size="sm" $color={TextColors.accent}>
              {t('hallMap.title')}
            </Typography>
          </InfoBlock>
        )}
      </InfoColumn>
    </Band.NarrowColumn>
  );
};
