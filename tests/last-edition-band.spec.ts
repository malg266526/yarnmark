import { expect, test } from '@playwright/test';

test('checks last edition band', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.addInitScript(() => {
    Math.random = () => 0;
  });

  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#lastEdition')).toHaveScreenshot('last-edition-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});

test('checks last edition band on phone', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'the desktop layout is checked by the last edition band test');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.addInitScript(() => {
    Math.random = () => 0;
  });

  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#lastEdition')).toHaveScreenshot('last-edition-band-phone.png');
});
