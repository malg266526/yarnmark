import { expect, test } from '@playwright/test';

test('opens the terms from the menu', async ({ page, isMobile }) => {
  await page.goto('/home');

  if (isMobile) {
    await page.getByRole('button', { name: 'Menu' }).click();
  }

  await page.getByRole('link', { name: 'statutes_menu_item' }).click();

  await expect(page.getByText('Krakoski Yarnmark regulations')).toBeVisible();
});
