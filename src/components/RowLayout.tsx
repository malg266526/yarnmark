import styled from 'styled-components';
import { Spacing } from '@/styles/spacings';

export const RowLayout = styled.div<{
  $wide?: boolean;
  $gap?: keyof typeof Spacing;
  $justify?: 'center' | 'space-evenly' | 'space-between' | 'flex-start';
  $align?: 'center' | 'flex-start';
}>`
  width: ${({ $wide }) => ($wide ? '100%' : 'initial')};

  display: flex;
  align-items: ${({ $align }) => $align || 'center'};
  justify-content: ${({ $justify }) => $justify || 'space-evenly'};
  gap: ${({ $gap }) => Spacing[$gap || 'sm']};
`;
