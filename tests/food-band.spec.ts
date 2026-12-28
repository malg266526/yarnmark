import { expect, test } from './fixtures.ts';

test('checks food band', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles({ bands: { foodEnabled: true } });

  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#food').locator('svg').first()).toBeVisible();
  await expect(page.locator('#food')).toHaveScreenshot('food-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});
