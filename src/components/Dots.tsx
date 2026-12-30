import styled from 'styled-components';
import { Spacing } from '@/styles/spacings';
import { Icon } from './Icon';
import ellipseLight from '@/assets/figmaIcons/ellipse_light.svg';
import ellipseMedium from '@/assets/figmaIcons/ellipse_medium.svg';
import ellipseStrong from '@/assets/figmaIcons/ellipse_strong.svg';
import { Button } from './Button';
import { useTypedTranslation } from '@/translations/useTypedTranslation';

const MiddleIcon = styled.div`
  margin-top: 1px;
`;

interface DotsProps {
  direction?: 'column' | 'row';
  size?: 'sm' | 'lg';
  onPrev?: () => void;
  onNext?: () => void;
}

const DotsLayout = styled.div<{ $direction?: DotsProps['direction'] }>`
  display: flex;
  flex-direction: ${({ $direction }) => $direction || 'row'};
  align-items: center;
  gap: ${Spacing.xs};
  padding: ${Spacing.xs};
`;

export const Dots = ({ direction, onPrev, onNext }: DotsProps) => {
  const t = useTypedTranslation();

  return (
    <DotsLayout $direction={direction}>
      <Button onClick={onPrev} aria-label={t('carousel.previousSlide')}>
        <Icon $size="xxs" $zIndex={0} $src={ellipseStrong} />
      </Button>

      <MiddleIcon>
        <Icon $size="xxs" $zIndex={0} $src={ellipseMedium} />
      </MiddleIcon>

      <Button onClick={onNext} aria-label={t('carousel.nextSlide')}>
        <Icon $size="xxs" $zIndex={0} $src={ellipseLight} />
      </Button>
    </DotsLayout>
  );
};
