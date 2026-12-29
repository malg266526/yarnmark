import { Picture } from '@/components/Picture';
import { TextColors } from '@/styles/theme';
import type { Partner } from './partners';
import { LogoWrapper, PartnersLogos, PartnersSectionWrapper, PartnersTitle } from './TeamAndPartnersBand.styled';

const LOGO_HEIGHT = 60;

type PartnersSectionProps = {
  title: string;
  partners: Partner[];
};

export const PartnersSection = ({ title, partners }: PartnersSectionProps) => (
  <PartnersSectionWrapper>
    <PartnersTitle as="h3" $size="lg" $weight="bold" $color={TextColors.secondary}>
      {title}
    </PartnersTitle>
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
