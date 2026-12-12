import styled from 'styled-components';
import { ScreenSize } from '@/styles/screeen-size';
import { Carouselge } from '@/components/carousels/Carouselge';

export const BandCarouselge = styled(Carouselge)`
  width: 550px;

  @media (max-width: ${ScreenSize.tablet}) {
    width: 100%;
  }
`;

export const LinkWrapper = styled.div`
  margin-left: -8px;
`;
