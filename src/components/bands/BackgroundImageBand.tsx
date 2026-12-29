import { ReactNode } from 'react';
import { Spacing } from '@/styles/spacings';
import { Align, BandRootLayout, BandSize, Justify } from './BandRootLayout';

interface BackgroundBand {
  id: string;
  children?: ReactNode;
  picture: ReactNode;
  padding?: keyof typeof Spacing;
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
