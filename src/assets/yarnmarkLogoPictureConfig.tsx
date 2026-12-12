import yarnmarkLogoSrc from './images/yarnmark/yarnmark_logo.jpg';
import yarnmarkLogoSrcWebp from './images/yarnmark/yarnmark_logo.webp';
import yarnmarkLogoSrcAvif from './images/yarnmark/yarnmark_logo.avif';

export const yarnmarkLogoPictureConfig = {
  fallbackUrl: yarnmarkLogoSrc,
  sources: [
    {
      type: 'image/webp',
      url: yarnmarkLogoSrcWebp
    },
    {
      type: 'image/avif',
      url: yarnmarkLogoSrcAvif
    }
  ]
};
