import { expect, test } from '@playwright/test';

test('opens the terms from the menu', async ({ page }) => {
  await page.goto('http://localhost:8090/home');

  await page.getByRole('link', { name: 'statutes_menu_item' }).click();

  await expect(page.getByText('Krakoski Yarnmark regulations')).toBeVisible();
});
