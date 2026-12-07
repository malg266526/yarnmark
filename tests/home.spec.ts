import { expect, test } from '@playwright/test';

test('opens the terms from the menu', async ({ page, isMobile }) => {
  await page.goto('/home');

  if (isMobile) {
    await page.getByRole('button', { name: 'Menu' }).click();
  }

  await page.getByRole('link', { name: 'Statute' }).click();

  await expect(page.getByText('Krakoski Yarnmark regulations')).toBeVisible();
});

test('shows bus and car access', async ({ page, isMobile }) => {
  test.skip(isMobile, 'LocationBand is not rendered on phones');

  await page.goto('/home');

  await page.getByRole('button', { name: 'How to get to us?' }).click();

  await expect(page.getByText('Accessible by car')).toBeVisible();
});
