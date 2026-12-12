import { expect, test } from '@playwright/test';

const VIEWPORT_WITH_NAVIGATION_BAND = { width: 1280, height: 1350 };

test('checks navigation band', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.setViewportSize(VIEWPORT_WITH_NAVIGATION_BAND);
  await page.goto('/home');

  await expect(page.getByRole('button', { name: 'Where to find us?' })).toBeVisible();
  await expect(page).toHaveScreenshot('navigation-band.png');
});
