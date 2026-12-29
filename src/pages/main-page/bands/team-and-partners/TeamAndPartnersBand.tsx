import { useCallback, useRef, useState } from 'react';
import styled from 'styled-components';
import { Band } from '@/components/bands/Band';
import { BackgroundColors, GrayScale, TextColors } from '@/styles/theme';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { RedesignSpacings } from '@/styles/spacings';
import { usePhone } from '@/hooks/usePhone';
import { ScreenSize } from '@/styles/screeen-size';
import { Picture } from '@/components/Picture';
import { Typography } from '@/components/Typography';
import { OrganizerDetailsCard } from './OrganizerDetailsCard';
import { ORGANIZER_IMAGES, organizerSlugs, type OrganizerSlug } from './organizers';
import { PARTNERS, WOOL_PATRONS } from './partners';
import { EDITION_TITLE_OPTIONS } from '@/configs/fairEditionConfig';

const LayoutWithActiveOrganizer = styled.div`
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

const OrganizersGrid = styled.div`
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

const AvatarButton = styled.button<{ $active: boolean }>`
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
    border: 5px solid ${({ $active }) => ($active ? '#793b3b' : GrayScale[100])};
    transition: all 0.3s ease;
    object-fit: cover;
  }

  &:hover img {
    transform: scale(1.05);
    border-color: #793b3b;
  }

  ${Typography} {
    color: ${({ $active }) => ($active ? '#793b3b' : GrayScale[600])};
  }
`;

const NameGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Separator = styled.hr`
  width: 80%;
  border: 0;
  height: 1px;
  background-color: ${GrayScale[200]};
  margin: ${RedesignSpacings.xl} 0;
`;

const PartnersSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${RedesignSpacings.md};
`;

const PartnersLogos = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: ${RedesignSpacings.xl};
  flex-wrap: wrap;
`;

const LogoWrapper = styled.div<{ $height?: number; $width?: number }>`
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

interface TeamAndPartnersBandProps {
  id: string;
}

export const TeamAndPartnersBand = ({ id }: TeamAndPartnersBandProps) => {
  const t = useTypedTranslation();
  const isPhone = usePhone();
  const detailRef = useRef<HTMLDivElement | null>(null);

  const [activeSlug, setActiveSlug] = useState<OrganizerSlug>(() => {
    const randomIndex = Math.floor(Math.random() * organizerSlugs.length);
    return organizerSlugs[randomIndex];
  });

  const onOrganizerClick = useCallback(
    (slug: OrganizerSlug) => {
      setActiveSlug(slug);
      if (isPhone) {
        detailRef.current?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [isPhone]
  );

  return (
    <Band.CenteredColumn id={id} size="md" color={BackgroundColors.card} padding={isPhone ? 'lg' : 'xxxl'}>
      <Band.Title>{t('teamAndPartners.title')}</Band.Title>

      <LayoutWithActiveOrganizer>
        <div ref={detailRef}>
          <OrganizerDetailsCard
            name={t(`teamAndPartners.organizers.${activeSlug}.name`)}
            title={t(`teamAndPartners.organizers.${activeSlug}.title`)}
            description={t(`teamAndPartners.organizers.${activeSlug}.description`)}
            instagram={t(`teamAndPartners.organizers.${activeSlug}.instagram`)}
            image={ORGANIZER_IMAGES[activeSlug]}
          />
        </div>

        <OrganizersGrid>
          {organizerSlugs.map((slug) => (
            <AvatarButton key={slug} $active={activeSlug === slug} onClick={() => onOrganizerClick(slug)}>
              <Picture
                picture={ORGANIZER_IMAGES[slug]}
                alt={slug}
                width={isPhone ? 100 : 150}
                height={isPhone ? 100 : 150}
              />
              <NameGroup>
                <Typography $size="md" $weight="bold">
                  {t(`teamAndPartners.organizers.${slug}.name`)}
                </Typography>
                <Typography $size="md" $weight="regular" $color={TextColors.secondary}>
                  {t(`teamAndPartners.organizers.${slug}.title`)}
                </Typography>
              </NameGroup>
            </AvatarButton>
          ))}
        </OrganizersGrid>
      </LayoutWithActiveOrganizer>

      <Separator />

      <PartnersSection>
        <Typography $size="lg" $weight="bold" $color={TextColors.secondary}>
          {t('teamAndPartners.mediaPartners', EDITION_TITLE_OPTIONS)}
        </Typography>
        <PartnersLogos>
          {PARTNERS.map((partner) => (
            <LogoWrapper key={partner.name}>
              <Picture picture={partner.logo} alt={partner.name} height={60} />
            </LogoWrapper>
          ))}
        </PartnersLogos>
      </PartnersSection>

      <Separator />

      <PartnersSection>
        <Typography $size="lg" $weight="bold" $color={TextColors.secondary}>
          {t('teamAndPartners.woolPatrons', EDITION_TITLE_OPTIONS)}
        </Typography>
        <PartnersLogos>
          {WOOL_PATRONS.map((partner) => (
            <LogoWrapper key={partner.name} $width={partner.width ?? 100}>
              <Picture picture={partner.logo} alt={partner.name} width={partner.width ?? 60} />
            </LogoWrapper>
          ))}
        </PartnersLogos>
      </PartnersSection>
    </Band.CenteredColumn>
  );
};
