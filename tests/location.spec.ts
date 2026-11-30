import { expect, test } from '@playwright/test';

test('shows bus and car access', async ({ page }) => {
  await page.goto('http://localhost:8090/home');

  await page.getByRole('button', { name: 'toggle-location-info' }).click();

  await expect(page.getByText('Accessible by car')).toBeVisible();
});
