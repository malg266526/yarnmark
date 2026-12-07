import { expect, test } from './fixtures.ts';

test('starts application', async ({ application }) => {
  await expect(application.storeName).toHaveValue('');
  await expect(application.standsCounter).toHaveText('0 of 3 selected');
});

test('shows error for empty form', async ({ application, submitted }) => {
  await application.submit();

  const storeNameField = application.page
    .getByRole('group')
    .filter({ hasText: 'What is the name of your brand or store?' });

  await expect(storeNameField).toContainText('Enter the store name');
  await expect(application.page.getByText('Choose one of the answers.')).toHaveCount(2);
  await expect(application.successDialog).not.toBeVisible();

  expect(submitted).toHaveLength(0);
});

test('allows at most 3 stands', async ({ application }) => {
  await application.selectStand('M1');
  await application.selectStand('M2');
  await application.selectStand('M3');

  await expect(application.standsCounter).toContainText('3 of 3');

  await application.selectStand('M4');
  await expect(application.standsCounter).toContainText('3 of 3');
});

test('submits the application', async ({ application, submitted }) => {
  expect(submitted).toHaveLength(0);

  await application.fillRequired();

  await application.submit();

  await expect(application.successDialog).toBeVisible();
  await expect(application.successDialog).toContainText('Wełniane Skarby');

  expect(submitted).toHaveLength(1);
  expect(submitted[0]).toMatchObject({
    storeName: 'Wełniane Skarby',
    preferredStands: [['S2']]
  });
});

test('shows an error when the API fails', async ({ application, submitted }) => {
  await application.page.route('**/api/vendors', (route) => {
    route.fulfill({ status: 500 });
  });

  expect(submitted).toHaveLength(0);

  await application.fillRequired();
  await application.submit();

  await expect(application.page.getByText('The application could not be saved. Please try again')).toBeVisible();
  expect(submitted).toHaveLength(0);
});

test('shows stands as not requested when no one picked them yet', async ({ application }) => {
  await expect(application.page.getByRole('button', { name: 'S1, No Interest' })).toBeVisible();
});

test('checks stands sizes on legend', async ({ application }) => {
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  const legend = application.page.getByRole('complementary', { name: 'Stand types' });

  await expect(legend).toHaveScreenshot('legend.png');
});

test('checks selected options', async ({ application }) => {
  test.skip(!!process.env.CI, 'different operation systems');

  await application.selectStand('S2');
  await application.selectStand('S3');

  await expect(application.page.getByRole('complementary', { name: 'Your options' })).toHaveScreenshot('options.png');
});
