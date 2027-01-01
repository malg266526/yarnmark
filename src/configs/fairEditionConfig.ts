import { getEditionTitleOptions } from '../utils/editionTitleUtils.ts';
import { toRomanNumeral } from '../utils/romanNumeralUtils.ts';

export type FairEditionMode = 'active' | 'archive';

export const FairEdition: {
  mode: FairEditionMode;
  upcomingEditionNumber: number;
  upcomingEditionYear: number;
  upcomingEditionDate: Date;
  preorderDeadline: Date;
  onlineSalesDeadline: Date;
  pastEditionYear: number;
} = {
  mode: 'active',
  upcomingEditionNumber: 4,
  upcomingEditionYear: 2027,
  upcomingEditionDate: new Date(2027, 3, 17),
  preorderDeadline: new Date(2027, 1, 28),
  onlineSalesDeadline: new Date(2027, 3, 16),
  pastEditionYear: 2026
};

export const EDITION_TITLE_OPTIONS = getEditionTitleOptions(FairEdition.mode, FairEdition.pastEditionYear);

export const UPCOMING_EDITION_NUMERAL = toRomanNumeral(FairEdition.upcomingEditionNumber);
