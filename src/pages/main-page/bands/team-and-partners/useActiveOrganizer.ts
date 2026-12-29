import { useCallback, useRef, useState } from 'react';
import { usePhone } from '@/hooks/usePhone';
import { organizerSlugs, type OrganizerSlug } from './organizers';

export const useActiveOrganizer = () => {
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

  return { activeSlug, detailRef, onOrganizerClick };
};
