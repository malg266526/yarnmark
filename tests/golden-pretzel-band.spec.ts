import { expect, test } from './fixtures.ts';

test('checks golden pretzel band', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles({ bands: { goldenPretzelEnabled: true } });

  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#goldenPretzel').locator('svg').first()).toBeVisible();
  await expect(page.locator('#goldenPretzel')).toHaveScreenshot('golden-pretzel-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});
