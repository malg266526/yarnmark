import { CSSProperties, ReactNode } from 'react';
import { RedesignSpacings } from '@/styles/spacings';
import { Align, BandRootLayout, BandSize, Justify } from './BandRootLayout';
import styled from 'styled-components';

interface BackgroundBand {
  id: string;
  children?: ReactNode;
  padding?: keyof typeof RedesignSpacings;
  size?: BandSize;
  justify?: Justify;
  align?: Align;
  direction?: 'column' | 'row';
  color: string;
  maxWidth?: `${number}%` | `${number}px`;
  overflow?: 'scroll' | 'auto';
  gap?: keyof typeof RedesignSpacings;
  style?: CSSProperties;
}

const BackgroundWrapper = styled.div<{ $color: string }>`
  display: flex;
  flex: 1;
  width: 100%;
  background: ${({ $color }) => $color};
`;

export const SolidBackgroundBand = ({
  id,
  children,
  color,
  padding,
  size,
  justify,
  align,
  direction,
  maxWidth,
  overflow,
  gap,
  style
}: BackgroundBand) => {
  return (
    <BackgroundWrapper $color={color}>
      <BandRootLayout
        id={id}
        $padding={padding}
        $size={size}
        $justify={justify}
        $align={align}
        $direction={direction}
        $maxWidth={maxWidth}
        $overflow={overflow}
        $gap={gap}
        style={style}
      >
        {children}
      </BandRootLayout>
    </BackgroundWrapper>
  );
};
