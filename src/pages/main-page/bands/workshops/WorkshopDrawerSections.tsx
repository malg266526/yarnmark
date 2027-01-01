import { Trans } from 'react-i18next';
import { Typography } from '@/components/Typography';
import { Expandable } from '@/components/Expandable';
import { TextToListFormatter } from '@/components/TextToListFormatter';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import type { WorkshopsEntry } from './workshopsData';
import { WorkshopSectionTitle } from './WorkshopDrawer.styled';

type WorkshopContent = { workshop: WorkshopsEntry };

export const WorkshopDrawerSections = ({ workshop }: WorkshopContent) => {
  const t = useTypedTranslation();

  return (
    <>
      <Expandable title={<WorkshopSectionTitle $size="md">{t('workshops.learnTitle')}</WorkshopSectionTitle>}>
        <Typography $size="sm">
          <TextToListFormatter text={workshop.description ? t(workshop.description) : '-'} />
        </Typography>
      </Expandable>

      {workshop.materials && (
        <Expandable title={<WorkshopSectionTitle $size="md">{t('workshops.materialsTitle')}</WorkshopSectionTitle>}>
          <Typography $size="sm">
            <TextToListFormatter text={t(workshop.materials)} />
          </Typography>
        </Expandable>
      )}

      {workshop.aboutMe && (
        <Expandable title={<WorkshopSectionTitle $size="md">{t('workshops.aboutInstructor')}</WorkshopSectionTitle>}>
          <Typography $size="sm">
            <Trans>{workshop.aboutMe ? t(workshop.aboutMe) : '-'}</Trans>
          </Typography>
        </Expandable>
      )}
    </>
  );
};
