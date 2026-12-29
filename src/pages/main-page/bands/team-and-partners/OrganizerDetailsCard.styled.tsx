import styled, { keyframes } from 'styled-components';
import { Typography } from '@/components/Typography';
import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { BackgroundColors, GrayScale, OrganizerColors } from '@/styles/theme';
import { RedesignSpacings } from '@/styles/spacings';
import { ScreenSize } from '@/styles/screeen-size';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const DetailsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 380px;
  min-width: 380px;
  height: 600px;
  background: ${BackgroundColors.card};
  padding: ${RedesignSpacings.lg};
  border-radius: 32px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  border: 1px solid ${GrayScale[100]};
  flex-shrink: 0;
  animation: ${fadeIn} 0.6s ease-out forwards;

  @media (max-width: ${ScreenSize.tablet}) {
    width: 100%;
    min-width: 100%;
    height: auto;
    min-height: 580px;
  }
`;

export const DetailImageWrapper = styled.div`
  width: 100%;
  margin-bottom: ${RedesignSpacings.md};
  display: flex;
  justify-content: center;

  img {
    border-radius: 20px;
    object-fit: cover;
  }
`;

export const Content = styled(FlexColumnLayout)`
  width: 100%;
  flex: 1;
`;

export const DescriptionText = styled(Typography)`
  font-style: italic;
  line-height: 1.6;
  color: ${GrayScale[800]};
  margin-top: ${RedesignSpacings.sm};
`;

export const InstagramLink = styled.a`
  text-decoration: none;
  color: ${OrganizerColors.accent};
  margin-top: auto;
  padding-top: ${RedesignSpacings.md};

  &:hover {
    text-decoration: underline;
  }
`;
