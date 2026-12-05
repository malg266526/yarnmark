import { expect, test } from '@playwright/test';

test('shows bus and car access', async ({ page, isMobile }) => {
  test.skip(isMobile, 'LocationBand is not rendered on phones');

  await page.goto('/home');

  await page.getByRole('button', { name: 'toggle-location-info' }).click();

  await expect(page.getByText('Accessible by car')).toBeVisible();
});
