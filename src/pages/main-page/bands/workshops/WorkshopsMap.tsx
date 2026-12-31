import { Picture } from '@/components/Picture';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import workshopsMapUrl from '@/assets/archive/images/workshops/mapka_warsztaty.jfif';
import workshopsMapUrlWebp from '@/assets/archive/images/workshops/mapka_warsztaty.webp';
import workshopsMapUrlAvif from '@/assets/archive/images/workshops/mapka_warsztaty.avif';

type WorkshopsMapProps = {
  width: number;
};

export const WorkshopsMap = ({ width }: WorkshopsMapProps) => {
  const t = useTypedTranslation();

  return (
    <Picture
      picture={{
        fallbackUrl: workshopsMapUrl,
        sources: [
          { type: 'image/avif', url: workshopsMapUrlAvif },
          { type: 'image/webp', url: workshopsMapUrlWebp }
        ]
      }}
      alt={t('workshops.mapAlt')}
      width={width}
    />
  );
};
