import { CSSProperties } from 'react';
import { PictureSource, sortPictureSources } from '@/utils/pictureSourcesUtils';

export type PictureType = {
  fallbackUrl: string;
  sources?: PictureSource[];
};

type PictureProps = {
  width?: `${number}%` | `${number}px` | number;
  height?: number;
  alt?: string;
  picture: PictureType;
  style?: CSSProperties;
  pictureStyle?: CSSProperties;
  className?: string;
  loading?: 'lazy' | 'eager';
};

export const Picture = ({ width, alt, picture, style, height, pictureStyle, className, loading }: PictureProps) => (
  <picture style={pictureStyle} className={className}>
    {sortPictureSources(picture.sources ?? []).map(({ type, url }, index) => (
      <source key={index} srcSet={url} type={type} />
    ))}

    <img width={width} height={height} src={picture.fallbackUrl} alt={alt ?? ''} style={style} loading={loading} />
  </picture>
);
