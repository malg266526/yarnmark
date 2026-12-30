import { ReactNode, useState } from 'react';
import { BackgroundPicture } from '@/components/BackgroundPicture';
import { Band } from '@/components/bands/Band';
import { usePhone } from '@/hooks/usePhone';
import { BandCarouselge } from '../../common.styled';
import { BandImage } from './bandImage';

type CarouselBandProps = {
  id: string;
  background: BandImage;
  backgroundFilter: string;
  children: ReactNode;
};

export const CarouselBand = ({ id, background, backgroundFilter, children }: CarouselBandProps) => {
  const isPhone = usePhone();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const picture = (
    <BackgroundPicture $filter={backgroundFilter} $opacity={0.8} $objectFit="cover">
      {background.avif && <source srcSet={background.avif} type="image/avif" />}
      {background.webp && <source srcSet={background.webp} type="image/webp" />}
      <img loading="lazy" src={background.jpg} alt={background.alt} />
    </BackgroundPicture>
  );

  return (
    <Band.Wallpaper id={id} size="lg" justify="flex-end" picture={picture} padding={isPhone ? 'sm' : 'xl'}>
      <BandCarouselge height="600px" selectedIndex={selectedIndex} onChange={setSelectedIndex} indicators="white">
        {children}
      </BandCarouselge>
    </Band.Wallpaper>
  );
};
