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
