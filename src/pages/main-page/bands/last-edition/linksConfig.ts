export const LastEditionShopLinks = {
  bag: 'https://wloczykijki.pl/pl/p/Torba-Krakoski-Yarnmark-Welny/3022',
  bottle: 'https://wloczykijki.pl/pl/p/Butelka-Krakoski-Yarnmark-Welny-2025/3577'
};

export interface LastEditionGalleryLink {
  to: string;
  handle: string;
  savedStories?: boolean;
}

export const LastEditionGalleryLinks: LastEditionGalleryLink[] = [
  {
    to: 'https://drive.google.com/drive/folders/1GUiZ03Em63k1AHeFiba1KZcAHoB1sm-W',
    handle: '@czarnagrafka'
  },
  {
    to: 'https://drive.google.com/drive/folders/12orPLbGi9M3qUfVq5XEWNhTixadRFrSJ',
    handle: '@labolens.photo'
  },
  {
    to: 'https://www.instagram.com/ataman_lenswork/',
    handle: '@ataman_lenswork',
    savedStories: true
  }
];
