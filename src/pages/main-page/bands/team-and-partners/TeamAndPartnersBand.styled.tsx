import styled from 'styled-components';
import { Typography } from '@/components/Typography';
import { GrayScale, OrganizerColors } from '@/styles/theme';
import { RedesignSpacings } from '@/styles/spacings';
import { ScreenSize } from '@/styles/screeen-size';

export const LayoutWithActiveOrganizer = styled.div`
  display: flex;
  width: 100%;
  align-items: flex-start;
  justify-content: center;
  gap: ${RedesignSpacings.xxxl};
  margin-top: ${RedesignSpacings.lg};

  @media (max-width: ${ScreenSize.tablet}) {
    flex-direction: column-reverse;
    align-items: center;
    gap: ${RedesignSpacings.xl};
  }
`;

export const OrganizersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: ${RedesignSpacings.lg};
  flex: 1;
  max-width: 650px;

  & > * {
    grid-column: span 2;
  }

  & > :nth-child(4) {
    grid-column: 2 / span 2;
  }

  @media (max-width: ${ScreenSize.phone}) {
    grid-template-columns: repeat(4, 1fr);
    width: 100%;
    gap: ${RedesignSpacings.md};

    & > :nth-child(n) {
      grid-column: span 2;
    }

    & > :nth-child(5) {
      grid-column: 2 / span 2;
    }
  }
`;

export const AvatarButton = styled.button<{ $active: boolean }>`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: ${RedesignSpacings.sm};
  transition: all 0.2s ease-in-out;
  padding: 0;

  img {
    border-radius: 50%;
    border: 5px solid ${({ $active }) => ($active ? OrganizerColors.accent : GrayScale[100])};
    transition: all 0.3s ease;
    object-fit: cover;
  }

  &:hover img {
    transform: scale(1.05);
    border-color: ${OrganizerColors.accent};
  }

  ${Typography} {
    color: ${({ $active }) => ($active ? OrganizerColors.accent : GrayScale[600])};
  }
`;

export const NameGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Separator = styled.hr`
  width: 80%;
  border: 0;
  height: 1px;
  background-color: ${GrayScale[200]};
  margin: ${RedesignSpacings.xl} 0;
`;

export const PartnersSectionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${RedesignSpacings.md};
`;

export const PartnersTitle = styled(Typography)`
  margin: 0;
`;

export const PartnersLogos = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: ${RedesignSpacings.xl};
  flex-wrap: wrap;
`;

export const LogoWrapper = styled.div<{ $height?: number; $width?: number }>`
  ${({ $width, $height }) => ($width ? `width: ${$width}px; height: auto;` : `height: ${$height || 60}px;`)}
  display: flex;
  align-items: center;
  opacity: 0.85;
  transition: all 0.3s ease;

  &:hover {
    opacity: 1;
    transform: translateY(-2px);
  }

  picture {
    ${({ $width }) => ($width ? 'width: 100%; height: auto;' : 'height: 100%;')}
  }

  img {
    ${({ $width }) => ($width ? 'width: 100%; height: auto;' : 'height: 100%; width: auto;')}
    max-width: 200px;
    object-fit: contain;
  }
`;
