import type { FairEditionMode } from '../configs/fairEditionConfig.ts';

const ARCHIVE_TITLE_CONTEXT = 'archive';

type EditionTitleOptions = {
  context?: typeof ARCHIVE_TITLE_CONTEXT;
  year?: number;
};

/**
 * Options passed as the second argument of `t()` for edition titles.
 * In archive mode i18next picks the `<key>_archive` translation and fills `{{year}}`,
 * e.g. `mediaPartners_archive: 'PATRONI MEDIALNI {{year}}'`. In active mode the plain `<key>` is used.
 */
export const getEditionTitleOptions = (mode: FairEditionMode, pastEditionYear: number): EditionTitleOptions => {
  if (mode === 'archive') {
    return {
      context: ARCHIVE_TITLE_CONTEXT,
      year: pastEditionYear
    };
  }

  return {};
};
