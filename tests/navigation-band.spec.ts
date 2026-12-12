import { expect, test } from '@playwright/test';

const TABLET_VIEWPORT = { width: 800, height: 900 };

test('checks navigation band', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.goto('/home');

  await expect(page.getByRole('link', { name: 'Where to find us?' })).toBeVisible();
  await expect(page.locator('#navigation')).toHaveScreenshot('navigation-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});

test('checks navigation band on tablet', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.setViewportSize(TABLET_VIEWPORT);
  await page.goto('/home');

  await expect(page.getByRole('link', { name: 'Where to find us?' })).toBeVisible();
  await expect(page.locator('#navigation')).toHaveScreenshot('navigation-band-tablet.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});
