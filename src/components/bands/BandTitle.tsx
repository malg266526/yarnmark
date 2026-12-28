import { Typography } from '../Typography';
import { ReactNode } from 'react';
import { usePhone } from '@/hooks/usePhone';
import { BackgroundColors, TextColors } from '@/styles/theme';
import styled from 'styled-components';
import { ScreenSize } from '@/styles/screeen-size';
import { RedesignSpacings } from '@/styles/spacings';

interface BandTitleProps {
  children?: ReactNode;
}

interface MainBandTitleProps extends BandTitleProps {
  as?: 'h1' | 'h2';
}

const BandHeading = styled(Typography)`
  margin: 0;
`;

const CenteredBandHeading = styled(BandHeading)`
  text-align: center;
`;

export const BandTitle = ({ children, as = 'h2' }: MainBandTitleProps) => {
  const isPhone = usePhone();

  if (isPhone) {
    return (
      <CenteredBandHeading as={as} $size="lg" $weight="bold">
        {children}
      </CenteredBandHeading>
    );
  }

  return (
    <BandHeading as={as} $size="xl" $weight="bold">
      {children}
    </BandHeading>
  );
};

const SecondaryTitle = styled(Typography)`
  margin: 0;

  @media (max-width: ${ScreenSize.phone}) {
    color: ${TextColors.secondary};
  }
`;

const SecondaryTitleWrapper = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  background: ${BackgroundColors.ticketBand};
  padding: ${RedesignSpacings.sm} 0;
`;

export const SecondaryBandTitle = ({ children }: BandTitleProps) => (
  <SecondaryTitleWrapper>
    <SecondaryTitle as="h2" $size="xl" $weight="bold">
      {children}
    </SecondaryTitle>
  </SecondaryTitleWrapper>
);

const Beam = styled.div`
  width: 100%;
  background-color: ${BackgroundColors.green.strong};
  color: white;
  text-align: center;
  padding: ${RedesignSpacings.xs};
`;

const BeamTypography = styled(Typography)`
  line-height: normal;
`;

export const BeamTitle = ({ children }: BandTitleProps) => (
  <Beam>
    <BeamTypography $size="xxl">{children}</BeamTypography>
  </Beam>
);
