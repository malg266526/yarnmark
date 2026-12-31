import { expect, test } from './fixtures.ts';

test('checks workshops band', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#workshops')).toHaveScreenshot('workshops-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});

test('checks workshops band on phone', async ({ page, isMobile, setToggles }) => {
  test.skip(!isMobile, 'the desktop layout is checked by the workshops band test');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  const band = page.locator('#workshops');
  await band.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  await expect
    .poll(() =>
      band.locator('img').evaluateAll((images) => images.every((image) => (image as HTMLImageElement).complete))
    )
    .toBe(true);

  await expect(band).toHaveScreenshot('workshops-band-phone.png', {
    stylePath: 'tests/styles/hide-header.css'
  });
});
