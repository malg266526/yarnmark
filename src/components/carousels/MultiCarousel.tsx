import styled from 'styled-components';
import { ReactNode, useRef, useState } from 'react';
import { Spacing } from '@/styles/spacings';
import { ScreenSize } from '@/styles/screeen-size';
import skeinIconSrc from '@/assets/images/yarnmark/indicator_skein_green.svg';
import { Icon } from '../Icon';
import { Button } from '../Button';
import { Dots } from '../Dots';
import { useTypedTranslation } from '@/translations/useTypedTranslation';

const Root = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: ${Spacing.sm} ${Spacing.sm};
  background-color: white;
  overflow: hidden;

  @media (max-width: ${ScreenSize.phone}) {
    padding: 0;
  }
`;

const SlidesWithNavigation = styled.div`
  display: flex;
  width: 100%;

  align-items: center;
  justify-content: space-between;
`;

const SlidesWrapper = styled.div`
  min-height: 500px;
  height: 100%;
  overflow: hidden;
  width: 100%;
`;

const Slides = styled.div<{ $padding: number; $gap: number }>`
  height: 100%;
  min-height: inherit;
  display: flex;
  align-items: center;
  gap: ${({ $gap }) => `${$gap}px`};
  padding: ${({ $padding }) => `${$padding}px`};
  overflow: hidden;
  position: relative;
  top: 0;
  left: ${Spacing.xs};
  transition: all 0.1s linear;

  @media (max-width: ${ScreenSize.phone}) {
    padding: ${Spacing.xs};
  }
`;

const NextIcon = styled(Icon)`
  transform: rotateY(180deg);
`;

const DotsWrapper = styled.span`
  width: 70px;
  height: 30px;
`;

const DefaultStyleConfig = {
  gap: 30,
  padding: 10
};

interface MultiCarouselProps {
  // Todo: make id obligatory
  items: ReactNode[];
  style?: {
    gap: number;
    padding: number;
  };
}

// Todo: measure card width
const CardWidth = 320;

const getOffsetByPosition = (position: number, gap: number, padding: number) => {
  return `${position * (CardWidth + gap + padding)}px`;
};

export const MultiCarousel = ({ items, style = DefaultStyleConfig }: MultiCarouselProps) => {
  const slidesContainerRef = useRef<HTMLDivElement>(null);

  const t = useTypedTranslation();
  const [firstCardIndex, setFirstCardIndex] = useState(0);

  const getSlidePosition = (index: number) => (index - firstCardIndex + items.length) % items.length;

  const goBack = () => {
    const updatedIndex = firstCardIndex > 0 ? firstCardIndex - 1 : items.length - 1;

    setFirstCardIndex(updatedIndex);
  };

  const goNext = () => {
    const updatedIndex = firstCardIndex < items.length ? firstCardIndex + 1 : 1;

    setFirstCardIndex(updatedIndex);
  };

  return (
    <Root id="carousel_container">
      <SlidesWithNavigation>
        <Button onClick={goBack} aria-label={t('carousel.previousSlide')}>
          <Icon $size="lg" $src={skeinIconSrc} />
        </Button>

        <SlidesWrapper id="slides_wrapper">
          <Slides id="carousel_slides" ref={slidesContainerRef} $gap={style?.gap} $padding={style?.padding}>
            {/*Todo: try to read props of item and use id as a key*/}
            {items.map((item, index) => (
              <MultiCarouselSlide
                key={`slide_item_${index}`}
                $left={getOffsetByPosition(getSlidePosition(index), style.gap, style.padding)}
              >
                {item}
              </MultiCarouselSlide>
            ))}
          </Slides>
        </SlidesWrapper>

        <Button onClick={goNext} aria-label={t('carousel.nextSlide')}>
          <NextIcon $size="lg" $src={skeinIconSrc} />
        </Button>
      </SlidesWithNavigation>

      <DotsWrapper>
        <Dots onPrev={goBack} onNext={goNext} />
      </DotsWrapper>
    </Root>
  );
};

interface MultiCarouselSlideProps {
  children: ReactNode;
  $left: string;
}

const SlideRoot = styled.div<{ $left: string }>`
  position: absolute;
  left: ${({ $left }) => $left};
  transition: all 0.1s linear;
`;

const MultiCarouselSlide = ({ children, $left }: MultiCarouselSlideProps) => {
  return <SlideRoot $left={$left}>{children}</SlideRoot>;
};
