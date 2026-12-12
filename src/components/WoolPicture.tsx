import { BackgroundPicture } from './BackgroundPicture';
import woolsAvifLandscape from '@/assets/images/yarnmark/wools.avif';
import woolsWebpLandscape from '@/assets/images/yarnmark/wools.webp';
import woolsJpgLandscape from '@/assets/images/yarnmark/wools.jfif';

export const WoolPicture = () => (
  <BackgroundPicture>
    <source srcSet={woolsAvifLandscape} type="image/avif" />
    <source srcSet={woolsWebpLandscape} type="image/avif" />

    <img src={woolsJpgLandscape} alt="wool skeins" />
  </BackgroundPicture>
);
