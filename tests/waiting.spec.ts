import { expect, test } from '@playwright/test';

test('selects a popular stand', async ({ page }) => {
  await page.goto('/vendor/apply');

  await page.getByRole('button', { name: 'Stand S1, High Interest' }).click();

  await expect(page.getByText('1 of 3 selected')).toBeVisible();
});
