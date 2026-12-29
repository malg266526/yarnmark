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
    <Typography as="h3" $size="lg" $weight="bold" $color={TextColors.secondary}>
      {title}
    </Typography>
    <PartnersLogos>
      {partners.map(({ name, logo, ratio, width }) => (
        <LogoWrapper key={name} $width={width}>
          <Picture
            picture={logo}
            alt={name}
            width={width ?? Math.round(LOGO_HEIGHT * ratio)}
            height={width ? Math.round(width / ratio) : LOGO_HEIGHT}
            loading="lazy"
          />
        </LogoWrapper>
      ))}
    </PartnersLogos>
  </PartnersSectionWrapper>
);
