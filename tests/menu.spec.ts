import { expect, test } from '@playwright/test';

const TALL_DESKTOP_VIEWPORT = { width: 1280, height: 1000 };

test('opens the terms from the menu', async ({ page, isMobile }) => {
  await page.goto('/home');

  if (isMobile) {
    await page.getByRole('button', { name: 'Menu' }).click();
  }

  await page.getByRole('link', { name: 'Statute' }).click();

  await expect(page.getByText('Krakoski Yarnmark regulations')).toBeVisible();
});

test('checks collapsed menu', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone menu has a different layout');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.setViewportSize(TALL_DESKTOP_VIEWPORT);
  await page.goto('/home');

  await expect(page.getByRole('navigation')).toHaveScreenshot('menu-collapsed.png');
});

test('checks expanded menu', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone menu has a different layout');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.setViewportSize(TALL_DESKTOP_VIEWPORT);
  await page.goto('/home');

  await page.getByRole('button', { name: 'Expand menu' }).click();

  await expect(page.getByRole('button', { name: 'Collapse menu' })).toBeVisible();
  await expect(page.getByRole('navigation')).toHaveScreenshot('menu-expanded.png');
});
