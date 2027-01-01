import { expect, test } from './fixtures.ts';

const TABLET_VIEWPORT = { width: 800, height: 900 };

test('checks navigation band', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles({ bands: { vendorsEnabled: true, hallMapEnabled: true } });
  await page.goto('/home');

  await expect(page.getByRole('link', { name: 'Where to find us?' })).toBeVisible();
  await expect(page.locator('#navigation')).toHaveScreenshot('navigation-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});

test('checks navigation band on tablet', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.setViewportSize(TABLET_VIEWPORT);
  await setToggles({ bands: { vendorsEnabled: true, hallMapEnabled: true } });
  await page.goto('/home');

  await expect(page.getByRole('link', { name: 'Where to find us?' })).toBeVisible();
  await expect(page.locator('#navigation')).toHaveScreenshot('navigation-band-tablet.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});
