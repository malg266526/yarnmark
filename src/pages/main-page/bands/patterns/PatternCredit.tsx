import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { Typography } from '@/components/Typography';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { PatternLink, PatternSecondaryLink, PatternTitle } from './PatternsBand.styled';
import type { YarnmarkPattern } from './patternsConfig';

type PatternCreditProps = {
  pattern: YarnmarkPattern;
  isPhone: boolean;
};

export const PatternCredit = ({ pattern, isPhone }: PatternCreditProps) => {
  const t = useTypedTranslation();

  return (
    <FlexColumnLayout $padding="none" $gap="xxs">
      <PatternTitle as="h3" $size={isPhone ? 'md' : 'lg'} $weight="bold">
        {t(pattern.titleKey)}
      </PatternTitle>

      {pattern.ravelryUrl && (
        <PatternLink to={pattern.ravelryUrl} target="_blank" rel="noreferrer">
          {t('patternsBand.viewOnRavelry')}
        </PatternLink>
      )}

      <Typography $size="md">
        {t(pattern.author.labelKey)}
        {pattern.author.instagram && (
          <>
            {' '}
            <PatternSecondaryLink to={pattern.author.instagram.url} target="_blank" rel="noreferrer">
              {pattern.author.instagram.handle}
            </PatternSecondaryLink>
          </>
        )}
      </Typography>
    </FlexColumnLayout>
  );
};
