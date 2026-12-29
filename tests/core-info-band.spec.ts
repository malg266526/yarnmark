import { expect, test } from './fixtures.ts';

test('checks core info band on phone', async ({ page, isMobile, setToggles }) => {
  test.skip(!isMobile, 'the core info band is rendered on phones only');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles({ tickets: { enabled: false }, bands: { hallMapEnabled: true } });

  await page.addInitScript(() => {
    Math.random = () => 0;
  });

  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#coreInfo')).toHaveScreenshot('core-info-band-phone.png');
});
