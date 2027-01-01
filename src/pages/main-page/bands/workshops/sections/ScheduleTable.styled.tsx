import styled from 'styled-components';
import { Spacing } from '@/styles/spacings';
import { HallColors } from '@/styles/theme';
import { Typography } from '@/components/Typography';
import { ScreenSize } from '@/styles/screeen-size';

export const Table = styled.div<{ $columns: number }>`
  display: grid;
  flex: 1;
  width: 100%;

  grid-template-columns: repeat(${({ $columns }) => $columns}, 1fr);
  grid-template-rows: auto;
  grid-gap: ${Spacing.sm};

  @media (max-width: ${ScreenSize.tablet}) {
    grid-template-columns: repeat(${({ $columns }) => $columns}, 160px);
    width: auto;
    grid-gap: ${Spacing.xxs};
  }
`;

export const Th = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
`;

export const Cell = styled.div<{ $background?: keyof typeof HallColors }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: ${Spacing.sm};
  border-radius: ${Spacing.xxs};
  min-height: 150px;
  gap: ${Spacing.xs};

  background-color: ${({ $background }) => ($background ? HallColors[$background] : 'transparent')};

  @media (max-width: ${ScreenSize.phone}) {
    padding: ${Spacing.xs};
    min-height: 120px;
    gap: ${Spacing.xxs};
  }
`;

export const EmptyCell = styled(Cell)`
  background-color: transparent;
  box-shadow: none;
`;

export const TableContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${Spacing.md};
  width: 100%;

  @media (max-width: ${ScreenSize.tablet}) {
    align-items: flex-start;
    overflow-x: auto;
    padding-bottom: ${Spacing.sm};
  }
`;

export const WorkshopTitle = styled(Typography)`
  @media (max-width: ${ScreenSize.phone}) {
    width: 100%;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;
