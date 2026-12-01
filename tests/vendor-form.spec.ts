import { expect, test } from '@playwright/test';

test('accepts the terms and conditions', async ({ page }) => {
  await page.goto('http://localhost:8090/vendor/apply');

  const termsCheckbox = page.getByRole('checkbox', { name: 'I accept the vendor stand terms and conditions' });

  await termsCheckbox.check();

  await expect(termsCheckbox).toBeChecked();
});

test('shows error when mandatory field empty', async ({ page }) => {
  await page.goto('http://localhost:8090/vendor/apply');

  const storeNameInput = page.getByRole('textbox', { name: 'Store Name' });

  await expect(storeNameInput).toBeEmpty();

  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.getByText('Enter the store name.')).toBeVisible();
});
