import { expect, test, type Browser, type Page } from '@playwright/test';

const LANGUAGE_STORAGE_KEY = 'language';

const STATUTES_BADGE = {
  pl: 'Przeczytaj przed udziałem',
  en: 'Read before attending'
};

async function openStatutes(browser: Browser, browserLanguage: string, savedLanguage?: string) {
  const context = await browser.newContext({ locale: browserLanguage });
  const page = await context.newPage();

  if (savedLanguage) {
    await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [LANGUAGE_STORAGE_KEY, savedLanguage]);
  }

  await page.goto('/statutes');

  return page;
}

async function expectBadgeIn(page: Page, language: keyof typeof STATUTES_BADGE) {
  await expect(page.getByText(STATUTES_BADGE[language], { exact: true })).toBeVisible();
}

test.describe('initial language', () => {
  test('pl-PL browser starts in Polish when no language was saved', async ({ browser }) => {
    const page = await openStatutes(browser, 'pl-PL');

    await expectBadgeIn(page, 'pl');
  });

  test('pl-PL browser starts in English when English was saved', async ({ browser }) => {
    const page = await openStatutes(browser, 'pl-PL', 'en');

    await expectBadgeIn(page, 'en');
  });

  test('en-US browser starts in English when no language was saved', async ({ browser }) => {
    const page = await openStatutes(browser, 'en-US');

    await expectBadgeIn(page, 'en');
  });

  test('en-US browser starts in Polish when Polish was saved', async ({ browser }) => {
    const page = await openStatutes(browser, 'en-US', 'pl');

    await expectBadgeIn(page, 'pl');
  });

  test('bare pl browser starts in Polish when no language was saved', async ({ browser }) => {
    const page = await openStatutes(browser, 'pl');

    await expectBadgeIn(page, 'pl');
  });

  test('pl-PL browser starts in Polish when an unsupported language was saved', async ({ browser }) => {
    const page = await openStatutes(browser, 'pl-PL', 'de');

    await expectBadgeIn(page, 'pl');
  });
});
