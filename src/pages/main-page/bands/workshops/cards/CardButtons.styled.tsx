import styled, { css } from 'styled-components';
import { Button, CtaButton } from '@/components/Button';
import { Radius } from '@/styles/cards';
import { BackgroundColors } from '@/styles/theme';

const focusOutline = css`
  outline: 2px solid ${BackgroundColors.green.strong};
`;

export const CardTitleButton = styled.button`
  all: unset;
  display: flex;
  justify-content: center;
  cursor: pointer;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: ${Radius.lg};
  }

  &:focus-visible::after {
    ${focusOutline};
    outline-offset: -2px;
  }
`;

export const CardCtaButton = styled(CtaButton)`
  position: relative;
  z-index: 1;

  &:focus-visible {
    ${focusOutline};
    outline-offset: 2px;
  }
`;

export const CardIconButton = styled(Button)`
  &:focus-visible {
    ${focusOutline};
    outline-offset: 2px;
  }
`;
