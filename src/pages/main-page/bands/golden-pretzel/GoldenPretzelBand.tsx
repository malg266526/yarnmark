import { Band } from '@/components/bands/Band';
import { Icon } from '@/components/Icon';
import pretzelIcon from '@/assets/iconify/pretzel.svg';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { FairEdition } from '@/configs/fairEditionConfig';
import { BackgroundColors } from '@/styles/theme';
import { Medallion, MedallionContent, Paragraph, ParagraphsColumn } from './GoldenPretzelBand.styled';

type GoldenPretzelBandProps = {
  id: string;
};

export const GoldenPretzelBand = ({ id }: GoldenPretzelBandProps) => {
  const t = useTypedTranslation();

  return (
    <Band.CenteredColumn id={id} padding="md" gap="md" color={BackgroundColors.goldenPretzelBand}>
      <MedallionContent>
        <Medallion>
          <Icon $size="90px" $src={pretzelIcon} />
        </Medallion>

        <Band.Title>{t('goldenPretzelBand.title', { year: FairEdition.upcomingEditionYear })}</Band.Title>

        <ParagraphsColumn $padding="none" $gap="sm" $align="center">
          <Paragraph $size="md">{t('goldenPretzelBand.paragraph1')}</Paragraph>
          <Paragraph $size="md">{t('goldenPretzelBand.paragraph2')}</Paragraph>
          <Paragraph $size="md">{t('goldenPretzelBand.paragraph3')}</Paragraph>
        </ParagraphsColumn>
      </MedallionContent>
    </Band.CenteredColumn>
  );
};
