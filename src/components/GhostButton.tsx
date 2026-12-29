import React from 'react';
import styled from 'styled-components';
import { Button } from './Button';
import { Spacing } from '@/styles/spacings';
import { BackgroundColors } from '@/styles/theme';

const GhostButtonLayout = styled(Button)`
  display: flex;
  height: 52px;
  padding: 0 16px;

  justify-content: center;
  align-items: center;
  gap: ${Spacing.xs};

  border-radius: 18px;
  border: 0.5px solid ${BackgroundColors.green.strong};

  color: ${BackgroundColors.green.strong};
`;

interface GhostButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export const GhostButton = ({ children, onClick }: GhostButtonProps) => (
  <GhostButtonLayout onClick={onClick}>{children}</GhostButtonLayout>
);
