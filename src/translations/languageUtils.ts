export const LANGUAGE_STORAGE_KEY = 'language';

const SUPPORTED_LANGUAGES = ['pl', 'en'] as const;

export type Language = (typeof SUPPORTED_LANGUAGES)[number];

const FALLBACK_LANGUAGE: Language = 'en';

function isSupportedLanguage(value: string | null): value is Language {
  return SUPPORTED_LANGUAGES.some((language) => language === value);
}

function getPrimaryLanguage(browserLanguage: string): string {
  return browserLanguage.split('-')[0].toLowerCase();
}

export function resolveInitialLanguage(storedLanguage: string | null, browserLanguage: string): Language {
  if (isSupportedLanguage(storedLanguage)) {
    return storedLanguage;
  }

  const primaryLanguage = getPrimaryLanguage(browserLanguage);

  return isSupportedLanguage(primaryLanguage) ? primaryLanguage : FALLBACK_LANGUAGE;
}
