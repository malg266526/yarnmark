import { expect, test } from '@playwright/test';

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
