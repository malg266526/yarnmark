import { expect, test } from './fixtures.ts';
import type { Page } from '@playwright/test';

const STATUTES_BADGE = {
  pl: 'Przeczytaj przed udziałem',
  en: 'Read before attending'
};

async function expectBadgeIn(page: Page, language: keyof typeof STATUTES_BADGE) {
  await expect(page.getByText(STATUTES_BADGE[language], { exact: true })).toBeVisible();
}

test.describe('initial language', () => {
  test.skip(({ isMobile }) => isMobile, 'language detection does not depend on the device');

  test('pl-PL browser starts in Polish when no language was saved', async ({ openStatutes }) => {
    const page = await openStatutes('pl-PL');

    await expectBadgeIn(page, 'pl');
  });

  test('pl-PL browser starts in English when English was saved', async ({ openStatutes }) => {
    const page = await openStatutes('pl-PL', 'en');

    await expectBadgeIn(page, 'en');
  });

  test('en-US browser starts in English when no language was saved', async ({ openStatutes }) => {
    const page = await openStatutes('en-US');

    await expectBadgeIn(page, 'en');
  });

  test('en-US browser starts in Polish when Polish was saved', async ({ openStatutes }) => {
    const page = await openStatutes('en-US', 'pl');

    await expectBadgeIn(page, 'pl');
  });

  test('bare pl browser starts in Polish when no language was saved', async ({ openStatutes }) => {
    const page = await openStatutes('pl');

    await expectBadgeIn(page, 'pl');
  });

  test('pl-PL browser starts in Polish when an unsupported language was saved', async ({ openStatutes }) => {
    const page = await openStatutes('pl-PL', 'de');

    await expectBadgeIn(page, 'pl');
  });
});
