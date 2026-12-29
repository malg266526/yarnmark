import styled from 'styled-components';
import { Spacing } from '@/styles/spacings';
import { ReactNode } from 'react';

export const RoundBorderWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid black;
  padding: ${Spacing.xs};
  border-radius: 50%;
`;

export const Root = styled.div`
  flex-shrink: 0;
  padding: ${Spacing.xxs};
  padding-right: ${Spacing.xs};
  border-radius: 50%;
  box-shadow: none;
  transition: all 150ms ease-in-out;
  background: transparent;
  cursor: pointer;
  overflow: hidden;
  position: relative;
`;

interface BorderIconProps {
  children?: ReactNode;
}

export const RoundBorderIcon = ({ children }: BorderIconProps) => (
  <Root>
    <RoundBorderWrapper>{children}</RoundBorderWrapper>
  </Root>
);
