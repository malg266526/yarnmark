import { ReactNode } from 'react';
import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { Icon } from '@/components/Icon';
import styled, { css } from 'styled-components';
import { GrayScale, TextColors } from '@/styles/theme';

const Block = styled(FlexColumnLayout)<{
  $disabled?: boolean;
  href?: string;
  target?: string;
  rel?: string;
}>`
  color: inherit;
  text-decoration: none;

  &:focus-visible {
    outline: 2px solid ${TextColors.accent};
    outline-offset: 2px;
  }

  ${({ $disabled }) =>
    $disabled &&
    css`
      cursor: not-allowed;
      color: ${GrayScale[600]};
      filter: grayscale(1);
    `}
`;

interface InfoBlockProps {
  icon: string;
  href?: string;
  target?: string;
  rel?: string;
  disabled?: boolean;
  children: ReactNode;
}

export const InfoBlock = ({ icon, href, target, rel, disabled, children }: InfoBlockProps) => (
  <Block
    as={href ? 'a' : undefined}
    href={href}
    target={target}
    rel={rel}
    $disabled={disabled}
    $gap="xs"
    $padding="none"
  >
    <Icon $size="lg" $zIndex={0} $src={icon} />
    {children}
  </Block>
);
