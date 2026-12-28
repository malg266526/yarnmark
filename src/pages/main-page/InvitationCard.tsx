import { SlantedCornersBox } from '@/components/SlantedCornersBox';
import { Picture } from '@/components/Picture';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { Typography } from '@/components/Typography';
import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import styled from 'styled-components';
import { RedesignSpacings } from '@/styles/spacings';
import { RowLayout } from '@/components/RowLayout';
import { BackgroundColors, GrayScale } from '@/styles/theme';
import { ScreenSize } from '@/styles/screeen-size';
import { Radius } from '@/styles/cards';
import { Band } from '@/components/bands/Band';
import { yarnmarkLogoPictureConfig } from '@/assets/yarnmarkLogoPictureConfig';
import { FairEdition, UPCOMING_EDITION_NUMERAL } from '@/configs/fairEditionConfig';
import { FAIR_CITY, FAIR_NAME, ORGANIZERS } from '@/configs/brand';

const Content = styled(FlexColumnLayout)`
  padding: ${RedesignSpacings.xl} ${RedesignSpacings.xxs} 0 ${RedesignSpacings.xxs};
  background-color: ${BackgroundColors.card};

  @media (max-width: ${ScreenSize.phone}) {
    background-color: ${GrayScale[200]};
    border-radius: ${Radius.xl};
  }
`;

const MiddleSection = styled(FlexColumnLayout)`
  padding: ${RedesignSpacings.xl} ${RedesignSpacings.md} ${RedesignSpacings.xs} ${RedesignSpacings.md};
`;

const SignatureSection = styled(FlexColumnLayout)`
  margin-bottom: ${RedesignSpacings.xl};
  padding-left: ${RedesignSpacings.md};
`;

const BottomSection = styled(RowLayout)`
  width: 100%;
  align-items: flex-end;
`;

interface InvitationCardProps {
  id?: string;
}

export const InvitationCard = ({ id }: InvitationCardProps) => {
  const t = useTypedTranslation();

  return (
    <SlantedCornersBox id={id} overflowSize="10px" width="400px" padding="none">
      <Content $gap="none">
        <Band.Title as="h1">{FAIR_NAME}</Band.Title>

        <MiddleSection $gap="md">
          <Typography $size="sm">{t('welcomeBand.invitation', { edition: UPCOMING_EDITION_NUMERAL })}</Typography>

          <FlexColumnLayout $gap="xs" $padding="none">
            <Typography $size="sm" $weight="bold">
              {t('welcomeBand.when', { date: FairEdition.upcomingEditionDate })}
            </Typography>
            <Typography $size="sm" $weight="bold">
              {t('welcomeBand.where')}
            </Typography>
            <Typography $size="sm" $weight="bold">
              {FAIR_CITY}
            </Typography>
          </FlexColumnLayout>

          <Typography $size="sm">{t('welcomeBand.haveFun')}</Typography>
        </MiddleSection>

        <BottomSection $justify="space-between" $gap="none">
          <SignatureSection $align="flex-start" $gap="sm" $padding="none">
            <Typography $size="sm">{t('welcomeBand.seeYou')}</Typography>
            <Typography $size="sm">
              {ORGANIZERS[0]} <br /> & {ORGANIZERS[1]}
            </Typography>
          </SignatureSection>

          <Picture picture={yarnmarkLogoPictureConfig} alt={t('welcomeBand.logoAlt')} width={156} height={212} />
        </BottomSection>
      </Content>
    </SlantedCornersBox>
  );
};
