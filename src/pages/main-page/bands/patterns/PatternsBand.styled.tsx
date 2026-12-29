import styled from 'styled-components';
import { Picture } from '@/components/Picture';
import { Kicker } from '@/components/Kicker';
import { Card } from '@/components/Card';
import { Link, SecondaryLink } from '@/components/Link';
import { Typography } from '@/components/Typography';
import { FontSize } from '@/styles/font-size';
import { ScreenSize } from '@/styles/screeen-size';
import { RedesignSpacings } from '@/styles/spacings';

const NARROW_TABLET_WIDTH = '767px';

export const EditionKicker = styled(Kicker)`
  font-size: ${FontSize.sm};
  font-weight: 600;
`;

export const PanelsRow = styled.div`
  width: 100%;
  max-width: 1404px;
  display: flex;
  align-items: stretch;
  gap: ${RedesignSpacings.md};

  @media (max-width: ${NARROW_TABLET_WIDTH}) {
    flex-direction: column;
  }
`;

export const EditionPanel = styled(Card)<{ $grow: number }>`
  flex: ${({ $grow }) => $grow} 1 0;
  min-width: 0;
  overflow: hidden;
  align-items: stretch;

  @media (max-width: ${NARROW_TABLET_WIDTH}) {
    flex: 0 0 auto;
  }
`;

export const PanelPhoto = styled(Picture)<{ $ratio: number }>`
  img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: ${({ $ratio }) => $ratio};
  }
`;

export const PanelBody = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${RedesignSpacings.sm};
  padding: ${RedesignSpacings.sm};
  text-align: center;
`;

export const PanelEntries = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${RedesignSpacings.sm};
  width: 100%;

  & > * {
    flex: 1 1 0;
    min-width: min-content;
  }

  @media (max-width: ${ScreenSize.phone}) {
    flex-direction: column;

    & > * {
      flex: 0 0 auto;
      min-width: 0;
    }
  }
`;

export const PatternTitle = styled(Typography)`
  margin: 0;
`;

export const PatternLink = styled(Link)`
  font-size: ${FontSize.md};
  white-space: nowrap;

  @media (max-width: ${ScreenSize.phone}) {
    white-space: normal;
  }
`;

export const PatternSecondaryLink = styled(SecondaryLink)`
  font-size: ${FontSize.md};
`;
