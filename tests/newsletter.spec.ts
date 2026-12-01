import { expect, test } from '@playwright/test';

test('fills mail input', async ({ page }) => {
  await page.goto('http://localhost:8090/info-for-vendors');
  await page.getByRole('textbox', { name: 'Email address Required' }).click();
  await page.getByRole('textbox', { name: 'Email address Required' }).fill('test@test.com');
  await expect(page.getByRole('textbox', { name: 'Email address Required' })).toHaveValue('test@test.com');
});
