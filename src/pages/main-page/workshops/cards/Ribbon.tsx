import styled from 'styled-components';
import { RedesignSpacings } from '@/styles/spacings';
import { BackgroundColors } from '@/styles/theme';
import { ScreenSize } from '@/styles/screeen-size';

const RIBBON_NOTCH_SIZE = '36px';

export const Ribbon = styled.div<{ $color?: string }>`
  color: #fff;

  padding-inline: calc(${RIBBON_NOTCH_SIZE} + ${RedesignSpacings.md});
  clip-path: polygon(0 0, 100% 0, calc(100% - ${RIBBON_NOTCH_SIZE}) 50%, 100% 100%, 0 100%, ${RIBBON_NOTCH_SIZE} 50%);
  background: ${({ $color }) => $color || BackgroundColors.green.strong}; /* the main color */
  width: 85%;

  padding: ${RedesignSpacings.xs} 0;
  text-align: center;

  @media (max-width: ${ScreenSize.phone}) {
    width: 100%;
  }
`;
