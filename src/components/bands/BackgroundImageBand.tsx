import { ReactNode } from 'react';
import { RedesignSpacings } from '@/styles/spacings';
import { Align, BandRootLayout, BandSize, Justify } from './BandRootLayout';

interface BackgroundBand {
  id: string;
  children?: ReactNode;
  picture: ReactNode;
  padding?: keyof typeof RedesignSpacings;
  size?: BandSize;
  justify?: Justify;
  align?: Align;
  direction?: 'column' | 'row';
}

export const BackgroundImageBand = ({
  id,
  children,
  picture,
  padding,
  size,
  justify,
  align,
  direction
}: BackgroundBand) => {
  return (
    <BandRootLayout id={id} $padding={padding} $size={size} $justify={justify} $align={align} $direction={direction}>
      {picture}

      {children}
    </BandRootLayout>
  );
};
