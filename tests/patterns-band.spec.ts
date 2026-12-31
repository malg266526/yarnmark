import { expect, test } from './fixtures.ts';
import type { Page } from '@playwright/test';

const expectLinksInsideCards = async (page: Page) => {
  const band = page.locator('#patterns');
  const cards = band.locator('div:has(> picture)');

  await expect(cards).toHaveCount(2);
  await page.evaluate(() => document.fonts.ready);

  for (const card of await cards.all()) {
    const cardBox = (await card.boundingBox())!;

    for (const link of await card.getByRole('link').all()) {
      const linkBox = (await link.boundingBox())!;

      expect(linkBox.x).toBeGreaterThanOrEqual(cardBox.x);
      expect(linkBox.x + linkBox.width).toBeLessThanOrEqual(cardBox.x + cardBox.width);
    }
  }
};

test('checks patterns band', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.goto('/home');

  await expect(page.locator('#patterns')).toHaveScreenshot('patterns-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});

test('checks patterns band on phone', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'the desktop layout is checked by the patterns band test');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#patterns')).toHaveScreenshot('patterns-band-phone.png', {
    stylePath: 'tests/styles/hide-header.css'
  });
});

test('keeps pattern links inside the cards on a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });

  await page.goto('/home');

  await expectLinksInsideCards(page);
});

test('keeps pattern links inside the cards on a narrow tablet', async ({ page }) => {
  await page.setViewportSize({ width: 641, height: 900 });

  await page.goto('/home');

  await expectLinksInsideCards(page);
});

test('keeps pattern links inside the cards on a small desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1025, height: 900 });

  await page.goto('/home');

  await expectLinksInsideCards(page);
});
