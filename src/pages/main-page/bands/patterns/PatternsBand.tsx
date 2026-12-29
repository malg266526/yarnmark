import { Band } from '@/components/bands/Band';
import { BackgroundColors } from '@/styles/theme';
import { usePhone } from '@/hooks/usePhone';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { YARNMARK_PATTERNS } from './patternsConfig';
import { groupPatternsByEdition } from './patternsUtils';
import { EDITION_PHOTOS } from './patternsPictures';
import { PatternCredit } from './PatternCredit';
import { EditionKicker, EditionPanel, PanelBody, PanelEntries, PanelPhoto, PanelsRow } from './PatternsBand.styled';

type PatternsBandProps = {
  id: string;
};

export const PatternsBand = ({ id }: PatternsBandProps) => {
  const t = useTypedTranslation();
  const isPhone = usePhone();
  const editions = groupPatternsByEdition(YARNMARK_PATTERNS);

  return (
    <Band.CenteredColumn
      id={id}
      size="md"
      gap={isPhone ? 'sm' : 'lg'}
      padding={isPhone ? 'md' : 'xxxl'}
      color={BackgroundColors.navigationBand}
      justify="center"
    >
      <Band.Title>{t('patternsBand.title')}</Band.Title>

      <PanelsRow>
        {editions.map(({ year, patterns }) => (
          <EditionPanel key={year} $grow={EDITION_PHOTOS[year].ratio}>
            <PanelPhoto
              $ratio={EDITION_PHOTOS[year].ratio}
              picture={EDITION_PHOTOS[year].picture}
              alt={t(EDITION_PHOTOS[year].altKey)}
              loading="lazy"
            />
            <PanelBody>
              <EditionKicker>{t('patternsBand.edition', { year })}</EditionKicker>
              <PanelEntries>
                {patterns.map((pattern) => (
                  <PatternCredit key={pattern.id} pattern={pattern} isPhone={isPhone} />
                ))}
              </PanelEntries>
            </PanelBody>
          </EditionPanel>
        ))}
      </PanelsRow>
    </Band.CenteredColumn>
  );
};
