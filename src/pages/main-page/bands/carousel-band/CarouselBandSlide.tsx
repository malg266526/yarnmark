import { ReactNode } from 'react';
import { Carouselge } from '@/components/carousels/Carouselge';
import { BandImage } from './bandImage';

const INTRO_FADE = 'linear-gradient(0deg, transparent 0%, rgb(255, 255, 255) 95%)';
const DETAILS_FADE = 'linear-gradient(0deg, transparent 0%, rgb(255, 255, 255) 80%)';

type CarouselBandSlideProps = {
  image: BandImage;
  isIntro?: boolean;
  isLazy?: boolean;
  children: ReactNode;
};

export const CarouselBandSlide = ({ image, isIntro, isLazy, children }: CarouselBandSlideProps) => (
  <Carouselge.Item>
    <Carouselge.ItemBackground $variant="bottom" $background={isIntro ? INTRO_FADE : DETAILS_FADE}>
      {image.avif && <source srcSet={image.avif} type="image/avif" />}
      {image.webp && <source srcSet={image.webp} type="image/webp" />}
      <img loading={isLazy ? 'lazy' : undefined} src={image.jpg} alt={image.alt} />
    </Carouselge.ItemBackground>

    {children}
  </Carouselge.Item>
);
