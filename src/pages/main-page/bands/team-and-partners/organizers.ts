import type { PictureType } from '@/components/Picture';

// Team faces assets
import ewaAvif from '@/assets/images/team-and-partners/ewa_face.avif';
import ewaWebp from '@/assets/images/team-and-partners/ewa_face.webp';
import ewaJpg from '@/assets/images/team-and-partners/ewa_face.jpg';

import karoAvif from '@/assets/images/team-and-partners/karo_face.avif';
import karoWebp from '@/assets/images/team-and-partners/karo_face.webp';
import karoJpeg from '@/assets/images/team-and-partners/karo_face.jpeg';

import malgoAvif from '@/assets/images/team-and-partners/malgo_face.avif';
import malgoWebp from '@/assets/images/team-and-partners/malgo_face.webp';
import malgoJpg from '@/assets/images/team-and-partners/malgo_face.jpg';

import dagmaraAvif from '@/assets/images/team-and-partners/dagmara_face.avif';
import dagmaraWebp from '@/assets/images/team-and-partners/dagmara_face.webp';
import dagmaraJpg from '@/assets/images/team-and-partners/dagmara_face.jpg';

import justynaAvif from '@/assets/images/team-and-partners/justynka_face.avif';
import justynaWebp from '@/assets/images/team-and-partners/justynka_face.webp';
import justynaJpg from '@/assets/images/team-and-partners/justynka_face.jpg';

export type OrganizerSlug = 'ewa' | 'karo' | 'malgo' | 'dagmara' | 'justyna';

export const organizerSlugs = ['ewa', 'karo', 'malgo', 'dagmara', 'justyna'] as readonly OrganizerSlug[];

export const ORGANIZER_IMAGES: Record<OrganizerSlug, PictureType> = {
  ewa: {
    fallbackUrl: ewaJpg,
    sources: [
      { type: 'image/avif', url: ewaAvif },
      { type: 'image/webp', url: ewaWebp }
    ]
  },
  karo: {
    fallbackUrl: karoJpeg,
    sources: [
      { type: 'image/avif', url: karoAvif },
      { type: 'image/webp', url: karoWebp }
    ]
  },
  malgo: {
    fallbackUrl: malgoJpg,
    sources: [
      { type: 'image/avif', url: malgoAvif },
      { type: 'image/webp', url: malgoWebp }
    ]
  },
  dagmara: {
    fallbackUrl: dagmaraJpg,
    sources: [
      { type: 'image/avif', url: dagmaraAvif },
      { type: 'image/webp', url: dagmaraWebp }
    ]
  },
  justyna: {
    fallbackUrl: justynaJpg,
    sources: [
      { type: 'image/avif', url: justynaAvif },
      { type: 'image/webp', url: justynaWebp }
    ]
  }
};
