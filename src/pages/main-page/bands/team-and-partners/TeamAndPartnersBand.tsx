import { useCallback, useRef, useState } from 'react';
import { Band } from '@/components/bands/Band';
import { BackgroundColors } from '@/styles/theme';
import { useTypedTranslation } from '@/translations/useTypedTranslation';
import { usePhone } from '@/hooks/usePhone';
import { OrganizerDetailsCard } from './OrganizerDetailsCard';
import { OrganizerAvatar } from './OrganizerAvatar';
import { PartnersSection } from './PartnersSection';
import { ORGANIZER_IMAGES, organizerSlugs, type OrganizerSlug } from './organizers';
import { PARTNERS, WOOL_PATRONS } from './partners';
import { LayoutWithActiveOrganizer, OrganizersGrid, Separator } from './TeamAndPartnersBand.styled';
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
            <OrganizerAvatar
              key={slug}
              name={t(`teamAndPartners.organizers.${slug}.name`)}
              title={t(`teamAndPartners.organizers.${slug}.title`)}
              image={ORGANIZER_IMAGES[slug]}
              imageAlt={slug}
              imageSize={isPhone ? 100 : 150}
              isActive={activeSlug === slug}
              onClick={() => onOrganizerClick(slug)}
            />
          ))}
        </OrganizersGrid>
      </LayoutWithActiveOrganizer>

      <Separator />

      <PartnersSection title={t('teamAndPartners.mediaPartners', EDITION_TITLE_OPTIONS)} partners={PARTNERS} />

      <Separator />

      <PartnersSection title={t('teamAndPartners.woolPatrons', EDITION_TITLE_OPTIONS)} partners={WOOL_PATRONS} />
    </Band.CenteredColumn>
  );
};
