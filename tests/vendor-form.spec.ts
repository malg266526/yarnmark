import { expect, test } from './fixtures.ts';

test('accepts the terms and conditions', async ({ vendorForm }) => {
  await vendorForm.terms.check();

  await expect(vendorForm.terms).toBeChecked();
});

test('fills in the store name', async ({ vendorForm }) => {
  await vendorForm.storeName.fill('Włóczykijki');

  await expect(vendorForm.storeName).toHaveValue('Włóczykijki');
});

test('shows error when mandatory field empty', async ({ vendorForm }) => {
  const storeNameInput = vendorForm.storeName;

  await expect(storeNameInput).toBeEmpty();

  await vendorForm.page.getByRole('button', { name: 'Submit' }).click();

  await expect(vendorForm.page.getByText('Enter the store name.')).toBeVisible();
});

test('answers yes/no questions', async ({ vendorForm }) => {
  await vendorForm.choose(
    'If selected stands would be unavailable, are you still interested in receiving an offer from us?',
    'yes'
  );

  await expect(
    vendorForm.answer(
      'If selected stands would be unavailable, are you still interested in receiving an offer from us?',
      'yes'
    )
  ).toBeChecked();
});
