import type { ReactNode } from 'react';
import { Band } from '@/components/bands/Band';
import { Icon } from '@/components/Icon';
import pretzelIcon from '@/assets/iconify/pretzel.svg';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { FairEdition } from '@/configs/fairEditionConfig';
import { BackgroundColors } from '@/styles/theme';
import {
  FrameContent,
  JourneyCard,
  JourneyContent,
  JourneyIcon,
  JourneyParagraph,
  JourneyParagraphs,
  Medallion,
  MedallionContent,
  Paragraph,
  ParagraphsColumn,
  type GoldenPretzelBandVariant
} from './GoldenPretzelBand.styled';

type GoldenPretzelBandProps = {
  id: string;
  variant?: GoldenPretzelBandVariant;
};

export const GoldenPretzelBand = ({ id, variant = 'original' }: GoldenPretzelBandProps) => {
  const t = useTypedTranslation();

  const title = <Band.Title>{t('goldenPretzelBand.title', { year: FairEdition.upcomingEditionYear })}</Band.Title>;
  const paragraphs = (
    <ParagraphsColumn $padding="none" $gap="sm" $align="center">
      <Paragraph $size="md">{t('goldenPretzelBand.paragraph1')}</Paragraph>
      <Paragraph $size="md">{t('goldenPretzelBand.paragraph2')}</Paragraph>
      <Paragraph $size="md">{t('goldenPretzelBand.paragraph3')}</Paragraph>
    </ParagraphsColumn>
  );
  const pretzel = <Icon $size="xxl" $src={pretzelIcon} />;
  const band = (content: ReactNode) => (
    <Band.CenteredColumn id={id} padding="md" gap="md" color={BackgroundColors.goldenPretzelBand}>
      {content}
    </Band.CenteredColumn>
  );

  if (variant === 'medallion') {
    return band(
      <MedallionContent>
        <Medallion>
          <Icon $size="90px" $src={pretzelIcon} />
        </Medallion>
        {title}
        {paragraphs}
      </MedallionContent>
    );
  }

  if (variant === 'frame') {
    return band(
      <FrameContent>
        {pretzel}
        {title}
        {paragraphs}
      </FrameContent>
    );
  }

  if (variant === 'journey') {
    return band(
      <JourneyContent>
        <JourneyIcon>
          <Icon $size="70px" $src={pretzelIcon} />
        </JourneyIcon>
        {title}
        <JourneyParagraphs>
          <JourneyCard>
            <JourneyParagraph $size="md">{t('goldenPretzelBand.paragraph1')}</JourneyParagraph>
          </JourneyCard>
          <JourneyCard>
            <JourneyParagraph $size="md">{t('goldenPretzelBand.paragraph2')}</JourneyParagraph>
          </JourneyCard>
          <JourneyCard>
            <JourneyParagraph $size="md">{t('goldenPretzelBand.paragraph3')}</JourneyParagraph>
          </JourneyCard>
        </JourneyParagraphs>
      </JourneyContent>
    );
  }

  return band(
    <>
      {pretzel}
      {title}
      {paragraphs}
    </>
  );
};
