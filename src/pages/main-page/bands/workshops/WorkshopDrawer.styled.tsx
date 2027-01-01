import styled from 'styled-components';
import { BackgroundColors, BorderColors, TextColors } from '@/styles/theme';
import { Spacing } from '@/styles/spacings';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/Button';

export const SheetHead = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${Spacing.xxs};
  padding: ${Spacing.xl} ${Spacing.lg} ${Spacing.md};
  background: ${BackgroundColors.green.strong};
  color: white;
`;

export const CloseX = styled(Button)`
  position: absolute;
  top: ${Spacing.md};
  right: ${Spacing.md};
  padding: ${Spacing.xs};
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid white;
    outline-offset: 2px;
  }
`;

export const SheetBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${Spacing.md};
  padding: ${Spacing.lg};
  flex: 1;
  overflow-y: auto;
`;

export const SheetFoot = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${Spacing.md};
  padding: ${Spacing.md} ${Spacing.lg} ${Spacing.lg};
  border-top: 0.5px solid ${BorderColors.subtleGreen};
`;

export const InfoRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: ${Spacing.xs};
`;

export const WorkshopSectionTitle = styled(Typography)`
  color: ${TextColors.secondary};
`;
