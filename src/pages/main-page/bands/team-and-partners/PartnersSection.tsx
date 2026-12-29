import { Picture } from '@/components/Picture';
import { Typography } from '@/components/Typography';
import { TextColors } from '@/styles/theme';
import type { Partner } from './partners';
import { LogoWrapper, PartnersLogos, PartnersSectionWrapper } from './TeamAndPartnersBand.styled';

const LOGO_HEIGHT = 60;

type PartnersSectionProps = {
  title: string;
  partners: Partner[];
};

export const PartnersSection = ({ title, partners }: PartnersSectionProps) => (
  <PartnersSectionWrapper>
    <Typography $size="lg" $weight="bold" $color={TextColors.secondary}>
      {title}
    </Typography>
    <PartnersLogos>
      {partners.map(({ name, logo, width }) => (
        <LogoWrapper key={name} $width={width}>
          <Picture picture={logo} alt={name} width={width} height={width ? undefined : LOGO_HEIGHT} />
        </LogoWrapper>
      ))}
    </PartnersLogos>
  </PartnersSectionWrapper>
);
