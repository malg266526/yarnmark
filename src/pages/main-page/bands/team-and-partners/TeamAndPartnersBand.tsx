import { useCallback, useRef, useState } from 'react';
import { Band } from '@/components/bands/Band';
import { BackgroundColors, TextColors } from '@/styles/theme';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { usePhone } from '@/hooks/usePhone';
import { Picture } from '@/components/Picture';
import { Typography } from '@/components/Typography';
import { OrganizerDetailsCard } from './OrganizerDetailsCard';
import { ORGANIZER_IMAGES, organizerSlugs, type OrganizerSlug } from './organizers';
import { PARTNERS, WOOL_PATRONS } from './partners';
import {
  LayoutWithActiveOrganizer,
  OrganizersGrid,
  AvatarButton,
  NameGroup,
  Separator,
  PartnersSection,
  PartnersLogos,
  LogoWrapper
} from './TeamAndPartnersBand.styled';
import { EDITION_TITLE_OPTIONS } from '@/configs/fairEditionConfig';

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
