import knitologUrlWebp from '@/assets/archive/images/workshops/Knitolog.webp';
import knitologUrl from '@/assets/archive/images/workshops/Knitolog.jfif';
import knitologUrlAvif from '@/assets/archive/images/workshops/Knitolog.avif';

import edknittedUrl from '@/assets/archive/images/workshops/edknitted.jfif';
import edknittedUrlAvif from '@/assets/archive/images/workshops/edknitted.avif';
import edknittedUrlWebp from '@/assets/archive/images/workshops/edkknitted.webp';

import kroopaUrl from '@/assets/archive/images/workshops/Kroopa2.jpg';
import kroopaUrlAvif from '@/assets/archive/images/workshops/Kroopa2.avif';
import kroopaUrlWebp from '@/assets/archive/images/workshops/Kroopa2.webp';

import iwonaUrl from '@/assets/archive/images/workshops/iwona.jfif';
import iwonaUrlAvif from '@/assets/archive/images/workshops/iwona.avif';
import iwonaUrlWebp from '@/assets/archive/images/workshops/iwona.webp';

import magdaUrl from '@/assets/archive/images/workshops/magda.jfif';
import magdaUrlAvif from '@/assets/archive/images/workshops/magda.avif';
import magdaUrlWebp from '@/assets/archive/images/workshops/magda.webp';

import skeinUrl from '@/assets/archive/images/workshops/skein2.jfif';
import skeinUrlAvif from '@/assets/archive/images/workshops/skein2.avif';
import skeinUrlWebp from '@/assets/archive/images/workshops/skein2.webp';

import noweHaftyUrl from '@/assets/archive/images/workshops/NoweHafty.jpg';
import noweHaftyUrlAvif from '@/assets/archive/images/workshops/NoweHafty.avif';
import noweHaftyUrlWebp from '@/assets/archive/images/workshops/NoweHafty.webp';

import splotkaUrl from '@/assets/archive/images/workshops/Splotka.jpg';
import splotkaUrlAvif from '@/assets/archive/images/workshops/Splotka.avif';
import splotkaUrlWebp from '@/assets/archive/images/workshops/Splotka.webp';

import sisUrl from '@/assets/archive/images/workshops/Sis.png';
import sisUrlAvif from '@/assets/archive/images/workshops/Sis.avif';
import sisUrlWebp from '@/assets/archive/images/workshops/Sis.webp';

import { UnprefixedTranslationKeys } from '@/translations/useTypedTranslation';

export type Room = 'conference' | 'library' | 'bursa1' | 'bursa2' | 'skein' | 'forum' | 'reading_room';

export type WeekDay = 'saturday' | 'sunday';

export type WorkshopsEntry = {
  topicKey: UnprefixedTranslationKeys;
  time: string;
  picture: {
    fallback: string;
    sources?: { type: string; url: string }[];
  };
  room: Room;
  price: number;
  description?: UnprefixedTranslationKeys;
  ticketUrl: string;
  isSoldOut: boolean;
  materials?: UnprefixedTranslationKeys;
  leading: string;
  links?: {
    raverly?: string;
    facebook?: string;
    instagram?: string;
    other?: string;
  };
  aboutMe?: UnprefixedTranslationKeys;
  weekDay?: WeekDay;
};

export const WorkshopsConfig: WorkshopsEntry[] = [
  // --- SPLOTKA ---
  {
    topicKey: 'workshops.splotka.title',
    time: '15:00 - 18:00', // Przykładowy czas
    leading: 'Monika Splotka',
    picture: {
      fallback: splotkaUrl,
      sources: [
        { type: 'image/avif', url: splotkaUrlAvif },
        { type: 'image/webp', url: splotkaUrlWebp }
      ]
    },
    isSoldOut: false,
    room: 'bursa2',
    price: 310,
    ticketUrl: 'https://wloczykijki.pl/pl/p/SPLOTKA-Warsztaty-Tkana-Makatka-ze-Splotka-SOBOTA/3905',
    description: 'workshops.splotka.description',
    materials: 'workshops.splotka.materials',
    aboutMe: 'workshops.splotka.aboutMe'
  },
  // --- IWONA ERIKSSON ---
  {
    topicKey: 'workshops.iwona.title_socks',
    time: '12:30 - 15:30',
    weekDay: 'saturday',
    leading: 'Iwona Eriksson',
    picture: {
      fallback: iwonaUrl,
      sources: [
        { type: 'image/avif', url: iwonaUrlAvif },
        { type: 'image/webp', url: iwonaUrlWebp }
      ]
    },
    isSoldOut: false,
    room: 'bursa1',
    price: 200,
    ticketUrl: 'https://wloczykijki.pl/pl/p/IWONA-ERIKSSON-Warsztaty-Skarpetki-od-gory-dla-poczatkujacych-SOBOTA/3902',
    description: 'workshops.iwona.description_socks',
    materials: 'workshops.iwona.materials_socks',
    aboutMe: 'workshops.iwona.aboutMe'
  },
  {
    topicKey: 'workshops.iwona.title_heels',
    time: '9:00 - 12:00',
    weekDay: 'sunday',
    leading: 'Iwona Eriksson',
    picture: {
      fallback: iwonaUrl,
      sources: [
        { type: 'image/avif', url: iwonaUrlAvif },
        { type: 'image/webp', url: iwonaUrlWebp }
      ]
    },
    isSoldOut: false,
    room: 'bursa1',
    price: 200,
    ticketUrl:
      'https://wloczykijki.pl/pl/p/IWONA-ERIKSSON-Warsztaty-Rozne-rodzaje-piet-w-skarpetach-cztery-rozne-piety-NIEDZIELA/3903',
    description: 'workshops.iwona.description_heels',
    materials: 'workshops.iwona.materials_heels',
    aboutMe: 'workshops.iwona.aboutMe'
  },

  // --- DRUTUTU ---
  {
    topicKey: 'workshops.drutututu.title',
    time: '9:00 - 12:00',
    leading: 'Magdalena @Drutu.tutu',
    picture: {
      fallback: magdaUrl,
      sources: [
        { type: 'image/avif', url: magdaUrlAvif },
        { type: 'image/webp', url: magdaUrlWebp }
      ]
    },
    isSoldOut: false,
    room: 'bursa2',
    price: 120,
    ticketUrl: 'https://wloczykijki.pl/pl/p/DRUTU.TUTU-Warsztaty-Podstawy-robienia-na-drutach-SOBOTA/3455',
    description: 'workshops.drutututu.description',
    materials: 'workshops.drutututu.materials',
    aboutMe: 'workshops.drutututu.aboutMe'
  },

  // --- INKA ---
  // {
  //   topicKey: 'workshops.inka.title',
  //   time: '15:00 - 17:30',
  //   leading: 'Inka',
  //   picture: {
  //     fallback: inkaUrl,
  //     sources: [
  //       { type: 'image/avif', url: inkaUrlAvif },
  //       { type: 'image/webp', url: inkaUrlWebp }
  //     ]
  //   },
  //   isSoldOut: false,
  //   room: 'reading_room',
  //   price: 120,
  //   ticketUrl: 'https://wloczykijki.pl/pl/p/INKA-Warsztaty-Szydelko-dla-leworecznych-SOBOTA-/3901',
  //   description: 'workshops.inka.description',
  //   materials: 'workshops.inka.materials',
  //   aboutMe: 'workshops.inka.aboutMe'
  // },

  // --- SIS HOMEMADE ---
  {
    topicKey: 'workshops.sishomemade.title',
    time: '12:30 - 15:30',
    leading: 'SisHomemade',
    picture: {
      fallback: sisUrl,
      sources: [
        { type: 'image/avif', url: sisUrlAvif },
        { type: 'image/webp', url: sisUrlWebp }
      ]
    },
    isSoldOut: false,
    room: 'library',
    price: 200,
    ticketUrl:
      'https://wloczykijki.pl/pl/p/SIS-Homemade-Warsztaty-AMIGURUMI-Zrob-Sekretny-Projekt-Yarnmarku-z-SIS-Homemade-SOBOTA/3906',
    description: 'workshops.sishomemade.description',
    materials: 'workshops.sishomemade.materials',
    aboutMe: 'workshops.sishomemade.aboutMe'
  },

  // --- KNITOLOG ---
  {
    topicKey: 'workshops.knitolog.title_tricks',
    time: '9:00 - 12:00',
    weekDay: 'saturday',
    leading: 'Dorota Morawiak-Lichota (KNITOLOG)',
    picture: {
      fallback: knitologUrl,
      sources: [
        { type: 'image/avif', url: knitologUrlAvif },
        { type: 'image/webp', url: knitologUrlWebp }
      ]
    },
    isSoldOut: false,
    room: 'bursa1',
    price: 200,
    ticketUrl:
      'https://wloczykijki.pl/pl/p/KNITOLOG-Warsztaty-Moje-dziewiarskie-triki%2C-techniki-i-inne-myki-SOBOTA/2839',
    description: 'workshops.knitolog.description_tricks',
    materials: 'workshops.knitolog.materials_tricks',
    aboutMe: 'workshops.knitolog.aboutMe'
  },
  {
    topicKey: 'workshops.knitolog.title_jacquard',
    time: '9:00 - 12:00',
    weekDay: 'sunday',
    leading: 'Dorota Morawiak-Lichota (KNITOLOG)',
    picture: {
      fallback: knitologUrl,
      sources: [
        { type: 'image/avif', url: knitologUrlAvif },
        { type: 'image/webp', url: knitologUrlWebp }
      ]
    },
    isSoldOut: false,
    room: 'reading_room',
    price: 200,
    ticketUrl: 'https://wloczykijki.pl/pl/p/KNITOLOG-Warsztaty-Zakard-NIEDZIELA/3904',
    description: 'workshops.knitolog.description_jacquard',
    materials: 'workshops.knitolog.materials_jacquard',
    aboutMe: 'workshops.knitolog.aboutMe'
  },

  // --- EDKNITTED ---
  {
    topicKey: 'workshops.edknitted.title',
    time: '9:00 - 12:00',
    leading: 'Asia EDKNITTED',
    picture: {
      fallback: edknittedUrl,
      sources: [
        { type: 'image/avif', url: edknittedUrlAvif },
        { type: 'image/webp', url: edknittedUrlWebp }
      ]
    },
    room: 'library',
    isSoldOut: false,
    materials: 'workshops.edknitted.materials',
    price: 180,
    description: 'workshops.edknitted.description',
    ticketUrl: 'https://wloczykijki.pl/pl/p/EDKNITTED-Warsztaty-Wzory-101-SOBOTA/3454',
    aboutMe: 'workshops.edknitted.aboutMe'
  },

  // --- NOWE HAFTY ---
  {
    topicKey: 'workshops.nowehafty.title',
    time: '12:30 - 14:30',
    leading: 'Katarzyna Kępka (Nowe Hafty)',
    picture: {
      fallback: noweHaftyUrl,
      sources: [
        { type: 'image/avif', url: noweHaftyUrlAvif },
        { type: 'image/webp', url: noweHaftyUrlWebp }
      ]
    },
    isSoldOut: true,
    room: 'bursa2',
    price: 150,
    ticketUrl: 'https://wloczykijki.pl/pl/p/NOWE-HAFTY-Warsztaty-Haftujemy-kwiaty-na-wiosne-SOBOTA/2836',
    description: 'workshops.nowehafty.description',
    materials: 'workshops.nowehafty.materials',
    aboutMe: 'workshops.nowehafty.aboutMe'
  },

  // KROOPA
  {
    topicKey: 'workshops.kroopa.title_beginner',
    time: '9:00 - 12:30',
    weekDay: 'saturday',
    leading: 'Karolina Kroopa Knits',
    picture: {
      fallback: kroopaUrl,
      sources: [
        { type: 'image/avif', url: kroopaUrlAvif },
        { type: 'image/webp', url: kroopaUrlWebp }
      ]
    },
    isSoldOut: true,
    room: 'conference', // Sala konferencyjna
    price: 200,
    ticketUrl: 'https://wloczykijki.pl/pl/p/KROOPA-Warsztaty-Podstawy-zakardu-SOBOTA/3453',
    description: 'workshops.kroopa.description',
    materials: 'workshops.kroopa.materials_sat', // Gabo Wool
    aboutMe: 'workshops.kroopa.aboutMe',
    links: {
      facebook: 'https://www.facebook.com/kroopaknits/',
      instagram: 'https://www.instagram.com/kroopa.knits/',
      raverly: 'https://www.ravelry.com/patterns/sources/kroopa-knits/patterns',
      other: 'https://kroopaknits.pl/'
    }
  },
  {
    topicKey: 'workshops.kroopa.title_beginner_sun',
    time: '9:00 - 12:30',
    weekDay: 'sunday',
    leading: 'Karolina Kroopa Knits',
    picture: {
      fallback: kroopaUrl,
      sources: [
        { type: 'image/avif', url: kroopaUrlAvif },
        { type: 'image/webp', url: kroopaUrlWebp }
      ]
    },
    isSoldOut: true,
    room: 'bursa2', // Biblioteka
    price: 200,
    ticketUrl: 'https://wloczykijki.pl/pl/p/KROOPA-Warsztaty-Podstawy-zakardu-NIEDZELA/3899',
    description: 'workshops.kroopa.description',
    materials: 'workshops.kroopa.materials_sun', // Sponsor XXX
    aboutMe: 'workshops.kroopa.aboutMe',
    links: {
      facebook: 'https://www.facebook.com/kroopaknits/',
      instagram: 'https://www.instagram.com/kroopa.knits/',
      raverly: 'https://www.ravelry.com/patterns/sources/kroopa-knits/patterns',
      other: 'https://kroopaknits.pl/'
    }
  },

  // --- SKEIN ---
  {
    topicKey: 'workshops.skein.title_sat',
    time: '13:00 - 16:00',
    weekDay: 'saturday',
    leading: 'Skein x @pixeldzierga',
    picture: {
      fallback: skeinUrl,
      sources: [
        { type: 'image/avif', url: skeinUrlAvif },
        { type: 'image/webp', url: skeinUrlWebp }
      ]
    },
    isSoldOut: true,
    room: 'conference',
    price: 310,
    ticketUrl: 'https://wloczykijki.pl/pl/p/SKEIN-Warsztaty-Punch-Needle-SOBOTA/3457',
    description: 'workshops.skein.description',
    materials: 'workshops.skein.materials',
    aboutMe: 'workshops.skein.aboutMe'
  },
  {
    topicKey: 'workshops.skein.title_sun',
    time: '11:00 - 14:00',
    weekDay: 'sunday',
    leading: 'Skein x @pixeldzierga',
    picture: {
      fallback: skeinUrl,
      sources: [
        { type: 'image/avif', url: skeinUrlAvif },
        { type: 'image/webp', url: skeinUrlWebp }
      ]
    },
    isSoldOut: true,
    room: 'skein',
    price: 310,
    ticketUrl: 'https://wloczykijki.pl/pl/p/SKEIN-Warsztaty-Punch-Needle-NIEDZIELA/3900',
    description: 'workshops.skein.description',
    materials: 'workshops.skein.materials',
    aboutMe: 'workshops.skein.aboutMe'
  }
];
