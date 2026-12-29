import type { PictureType } from '@/components/Picture';

import loveKrakowPng from '@/assets/images/team-and-partners/love_krakow.png';
import loveKrakowWebp from '@/assets/images/team-and-partners/love_krakow.webp';
import loveKrakowAvif from '@/assets/images/team-and-partners/love_krakow.avif';
import eskaSvg from '@/assets/images/team-and-partners/ESKA_pantone_outline.svg';

import lainePng from '@/assets/images/team-and-partners/wool/laine.png';
import laineWebp from '@/assets/images/team-and-partners/wool/laine.webp';
import laineAvif from '@/assets/images/team-and-partners/wool/laine.avif';
import lbaPng from '@/assets/images/team-and-partners/wool/lba.png';
import lbaWebp from '@/assets/images/team-and-partners/wool/lba.webp';
import lbaAvif from '@/assets/images/team-and-partners/wool/lba.avif';
import muudPng from '@/assets/images/team-and-partners/wool/muud.png';
import muudWebp from '@/assets/images/team-and-partners/wool/muud.webp';
import muudAvif from '@/assets/images/team-and-partners/wool/muud.avif';
import myakWebp from '@/assets/images/team-and-partners/wool/myak.webp';
import myakAvif from '@/assets/images/team-and-partners/wool/myak.avif';
import rosariosWebp from '@/assets/images/team-and-partners/wool/rosarios.webp';
import rosariosAvif from '@/assets/images/team-and-partners/wool/rosarios.avif';

type Partner = {
  name: string;
  logo: PictureType;
  width?: number;
};

export const PARTNERS: Partner[] = [
  { name: 'Radio Eska', logo: { fallbackUrl: eskaSvg, sources: [] } },
  {
    name: 'LoveKraków',
    logo: {
      fallbackUrl: loveKrakowPng,
      sources: [
        { type: 'image/avif', url: loveKrakowAvif },
        { type: 'image/webp', url: loveKrakowWebp }
      ]
    }
  }
];

export const WOOL_PATRONS: Partner[] = [
  {
    name: 'Laine',
    logo: {
      fallbackUrl: lainePng,
      sources: [
        { type: 'image/avif', url: laineAvif },
        { type: 'image/webp', url: laineWebp }
      ]
    }
  },
  {
    name: 'LBA',
    logo: {
      fallbackUrl: lbaPng,
      sources: [
        { type: 'image/avif', url: lbaAvif },
        { type: 'image/webp', url: lbaWebp }
      ]
    }
  },
  {
    name: 'Muud',
    logo: {
      fallbackUrl: muudPng,
      sources: [
        { type: 'image/avif', url: muudAvif },
        { type: 'image/webp', url: muudWebp }
      ]
    }
  },
  {
    name: 'Myak',
    logo: {
      fallbackUrl: myakWebp,
      sources: [{ type: 'image/avif', url: myakAvif }]
    },
    width: 100
  },
  {
    name: 'Rosarios 4',
    logo: {
      fallbackUrl: rosariosWebp,
      sources: [{ type: 'image/avif', url: rosariosAvif }]
    },
    width: 150
  }
];
