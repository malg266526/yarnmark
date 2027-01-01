import styled, { keyframes } from 'styled-components';
import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { Typography } from '@/components/Typography';
import { ScreenSize } from '@/styles/screeen-size';
import { Spacing } from '@/styles/spacings';

export const ParagraphsColumn = styled(FlexColumnLayout)`
  padding-bottom: ${Spacing.xs};
`;

export const Paragraph = styled(Typography)`
  max-width: 600px;
  text-align: center;
`;

export const MedallionContent = styled(FlexColumnLayout)`
  width: 100%;
  max-width: 760px;
  padding: ${Spacing.md};
  gap: ${Spacing.md};
  align-items: center;
  border: 1px solid #e7c56a;
  border-radius: 28px;
  background: #fffdf5;
  box-shadow: 0 12px 30px rgba(120, 82, 20, 0.12);

  @media (max-width: ${ScreenSize.phone}) {
    padding: ${Spacing.sm};
  }
`;

const medallionGlow = keyframes`
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(218, 165, 32, 0.2), inset 0 0 0 1px rgba(255, 255, 255, 0.65);
  }
  50% {
    box-shadow: 0 0 0 8px rgba(218, 165, 32, 0.12), inset 0 0 0 1px rgba(255, 255, 255, 0.65);
  }
`;

export const Medallion = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 140px;
  height: 140px;
  border: 4px solid #d4a017;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #fff9c4 0%, #f6d56b 65%, #e7b53c 100%);
  animation: ${medallionGlow} 4s ease-in-out infinite;

  @media (max-width: ${ScreenSize.phone}) {
    width: 112px;
    height: 112px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
