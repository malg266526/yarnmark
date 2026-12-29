import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { Band } from '@/components/bands/Band';
import { Picture } from '@/components/Picture';
import styled from 'styled-components';
import { RedesignSpacings } from '@/styles/spacings';
import { ScreenSize } from '@/styles/screeen-size';
import bagUrlPng from '@/assets/images/last-edition/bag.png';
import bagUrlWebp from '@/assets/images/last-edition/bag_webp.webp';
import bagUrlAvif from '@/assets/images/last-edition/bag_avif.avif';
import { RowLayout } from '@/components/RowLayout';
import { usePhone } from '@/hooks/usePhone';
import { BackgroundColors } from '@/styles/theme';
import { LogoLinksSection } from './LogoLinksSection';
import { LastEditionGalleryLinks, LastEditionShopLinks } from './linksConfig';

const Root = styled(FlexColumnLayout)`
  padding: ${RedesignSpacings.xl} 0;

  @media (max-width: ${ScreenSize.phone}) {
    padding: ${RedesignSpacings.sm} 0;
  }
`;

interface LastEditionBandProps {
  id: string;
}

export const LastEditionBand = ({ id }: LastEditionBandProps) => {
  const t = useTypedTranslation();
  const isPhone = usePhone();

  const bandContent = (
    <Root $align="flex-start" $padding="none" $gap="lg">
      <Band.Title>{t('previousEdition.thankYou')}</Band.Title>

      <RowLayout $wide $justify="space-between">
        <FlexColumnLayout $padding="none" $align="flex-start" $gap="lg">
          <LogoLinksSection
            title={t('previousEdition.yarnmarkShop')}
            links={[
              { to: LastEditionShopLinks.bag, label: t('previousEdition.yarnmarkBag') },
              { to: LastEditionShopLinks.bottle, label: t('previousEdition.bottle') }
            ]}
          />

          <LogoLinksSection
            title={t('previousEdition.yarnmarkGallery')}
            links={LastEditionGalleryLinks.map((link) => ({
              to: link.to,
              label: link.savedStories
                ? `${t('previousEdition.photosBy')} ${link.handle} ${t('previousEdition.savedStories')}`
                : `${t('previousEdition.photosBy')} ${link.handle}`
            }))}
          />
        </FlexColumnLayout>

        {!isPhone && (
          <Picture
            picture={{
              fallbackUrl: bagUrlPng,
              sources: [
                {
                  type: 'image/avif',
                  url: bagUrlAvif
                },
                {
                  type: 'image/webp',
                  url: bagUrlWebp
                }
              ]
            }}
            width={126}
            height={196}
          />
        )}
      </RowLayout>
    </Root>
  );

  if (isPhone) {
    return (
      <Band.Empty id={id} color={BackgroundColors.ticketBand} padding="sm">
        {bandContent}
      </Band.Empty>
    );
  }

  return (
    <Band.CenteredColumn id={id} color={BackgroundColors.lastEditionBand} padding="xxxl" gap="lg">
      {bandContent}
    </Band.CenteredColumn>
  );
};
