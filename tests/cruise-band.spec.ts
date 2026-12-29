import { expect, test } from './fixtures.ts';

test('checks cruise band', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles({ bands: { cruiseEnabled: true } });

  await page.addInitScript(() => {
    Math.random = () => 0;
  });

  await page.goto('/home');

  const band = page.locator('#cruise');
  await band.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  await expect(band.locator('svg')).toHaveCount(2);
  await expect
    .poll(() =>
      band.locator('img').evaluateAll((images) => images.every((image) => (image as HTMLImageElement).complete))
    )
    .toBe(true);

  await expect(band).toHaveScreenshot('cruise-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});

test('checks cruise band on phone', async ({ page, isMobile, setToggles }) => {
  test.skip(!isMobile, 'the desktop layout is checked by the cruise band test');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles({ bands: { cruiseEnabled: true } });

  await page.addInitScript(() => {
    Math.random = () => 0;
  });

  await page.goto('/home');

  const band = page.locator('#cruise');
  await band.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  await expect(band.locator('svg')).toHaveCount(2);
  await expect
    .poll(() =>
      band.locator('img').evaluateAll((images) => images.every((image) => (image as HTMLImageElement).complete))
    )
    .toBe(true);

  await expect(band).toHaveScreenshot('cruise-band-phone.png', {
    stylePath: 'tests/styles/hide-header.css'
  });
});
