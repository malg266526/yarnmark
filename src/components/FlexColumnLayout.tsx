import styled from 'styled-components';
import { Spacing } from '@/styles/spacings';

export const FlexColumnLayout = styled.div<{
  $fullHeight?: boolean;
  $justifyContent?: string;
  $gap?: keyof typeof Spacing;
  $padding?: keyof typeof Spacing;
  $align?: string;
  $width?: `${number}%` | `${number}px`;
}>`
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;

  width: ${({ $width }) => $width || 'initial'};

  gap: ${({ $gap }) => Spacing[$gap || 'md']};
  padding: ${({ $padding }) => Spacing[$padding || 'md']};

  height: ${({ $fullHeight }) => ($fullHeight ? '100%' : 'initial')};
  justify-content: ${({ $justifyContent }) => ($justifyContent ? $justifyContent : 'initial')};
  align-items: ${({ $align }) => ($align ? $align : 'center')};
`;
