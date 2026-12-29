import { ReactNode } from 'react';
import { FlexColumnLayout } from '@/components/FlexColumnLayout';
import { SecondaryLink } from '@/components/Link';
import { Picture } from '@/components/Picture';
import { Typography } from '@/components/Typography';
import { yarnmarkLogoPictureConfig } from '@/assets/yarnmarkLogoPictureConfig';
import styled from 'styled-components';
import { RedesignSpacings } from '@/styles/spacings';

const LogoSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${RedesignSpacings.sm};
`;

interface LogoLinksSectionLink {
  to: string;
  label: ReactNode;
}

interface LogoLinksSectionProps {
  title: string;
  links: LogoLinksSectionLink[];
}

export const LogoLinksSection = ({ title, links }: LogoLinksSectionProps) => (
  <LogoSection>
    <Picture picture={yarnmarkLogoPictureConfig} width={45} height={60} />
    <FlexColumnLayout $padding="none" $gap="xxs" $align="flex-start">
      <Typography as="h3" $size="md" $weight="bold">
        {title}
      </Typography>
      {links.map((link) => (
        <SecondaryLink key={link.to} to={link.to} target="_blank" rel="noreferrer">
          <Typography $size="sm">{link.label}</Typography>
        </SecondaryLink>
      ))}
    </FlexColumnLayout>
  </LogoSection>
);
