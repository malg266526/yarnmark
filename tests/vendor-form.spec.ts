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

test('answers yes/no questions', async ({ page }) => {
  await page.goto('http://localhost:8090/vendor/apply');

  const radioQuestions = page.getByRole('group');
  const offerQuestion = radioQuestions.filter({
    hasText: 'If selected stands would be unavailable, are you still interested in receiving an offer from us?'
  });

  const yesRadio = offerQuestion.getByRole('radio', { name: 'Yes' });
  await yesRadio.check();

  const sponsorQuestion = radioQuestions.filter({
    hasText: 'Are you interested in becoming a sponsor of workshops or contests related to the fair?'
  });

  const noRadio = sponsorQuestion.getByRole('radio', { name: 'No' });
  await noRadio.check();

  await expect(yesRadio).toBeChecked();
  await expect(noRadio).toBeChecked();
});
