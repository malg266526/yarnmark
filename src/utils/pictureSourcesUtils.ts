export type PictureSource = {
  type: string;
  url: string;
};

const AVIF_MIME_TYPE = 'image/avif';
const WEBP_MIME_TYPE = 'image/webp';

const SOURCE_PRIORITY: Record<string, number> = {
  [AVIF_MIME_TYPE]: 0,
  [WEBP_MIME_TYPE]: 1
};

const priorityOfType = (type: string): number => SOURCE_PRIORITY[type] ?? 2;

export const sortPictureSources = (sources: PictureSource[]): PictureSource[] =>
  [...sources].sort((first, second) => priorityOfType(first.type) - priorityOfType(second.type));
