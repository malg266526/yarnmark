import styled from 'styled-components';
import { Picture } from '@/components/Picture';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import workshopsMapUrl from '@/assets/archive/images/workshops/mapka_warsztaty.jfif';
import workshopsMapUrlWebp from '@/assets/archive/images/workshops/mapka_warsztaty.webp';
import workshopsMapUrlAvif from '@/assets/archive/images/workshops/mapka_warsztaty.avif';
import { Spacing } from '@/styles/spacings';
import { ScreenSize } from '@/styles/screeen-size';

const MapWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding-top: ${Spacing.md};

  img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
  }

  @media (max-width: ${ScreenSize.phone}) {
    padding-top: 0;
  }
`;

type WorkshopsMapProps = {
  width: number;
};

export const WorkshopsMap = ({ width }: WorkshopsMapProps) => {
  const t = useTypedTranslation();

  return (
    <MapWrapper>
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
    </MapWrapper>
  );
};
