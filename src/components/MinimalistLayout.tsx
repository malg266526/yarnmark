import styled from 'styled-components';
import { ScreenSize } from '@/styles/screeen-size';
import { Spacing } from '@/styles/spacings';

export const MinimalistLayout = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;

  gap: ${Spacing.sm};
  padding: ${Spacing.xxl} 100px ${Spacing.md} ${Spacing.md};

  align-self: flex-end;
  align-items: flex-end;

  @media (max-width: ${ScreenSize.phone}) {
    padding: ${Spacing.sm};
  }
`;
