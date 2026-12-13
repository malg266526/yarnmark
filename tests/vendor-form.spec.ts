import { LOGO } from './application-page.ts';
import { expect, test } from './fixtures.ts';

test('form starts empty', async ({ application }) => {
  await expect(application.storeName).toHaveValue('');
  await expect(application.standsCounter).toHaveText('0 of 3 selected');
});

test('shows errors for an empty form', async ({ application, submitted }) => {
  await application.submit();

  await expect(application.page.getByText('Enter the store name.')).toBeVisible();
  await expect(application.page.getByText('Choose one of the answers.')).toHaveCount(2);
  await expect(application.successDialog).not.toBeVisible();

  expect(submitted).toHaveLength(0);
});

test('allows at most 3 stands', async ({ application }) => {
  await application.selectStand('M1');
  await application.selectStand('M2');
  await application.selectStand('M3');

  await expect(application.standsCounter).toHaveText('3 of 3 selected');

  await application.selectStand('M4');
  await expect(application.standsCounter).toHaveText('3 of 3 selected');
});

test('shows an error for a store name with only spaces', async ({ application, submitted }) => {
  await application.storeName.fill('   ');
  await application.submit();

  await expect(application.page.getByText('Enter the store name.')).toBeVisible();

  expect(submitted).toHaveLength(0);
});

test('shows an error for an invalid phone number', async ({ application, submitted }) => {
  await application.fillRequired();
  await application.phoneNumber.fill('123');

  await application.submit();

  await expect(application.page.getByText('Enter a valid phone number.')).toBeVisible();

  expect(submitted).toHaveLength(0);
});

test('shows an error for an invalid email address', async ({ application, submitted }) => {
  await application.fillRequired();
  await application.email.fill('sklep@example');

  await application.submit();

  await expect(application.page.getByText('Enter a valid email address.')).toBeVisible();

  expect(submitted).toHaveLength(0);
});

test('submits the application', async ({ application, submitted }) => {
  expect(submitted).toHaveLength(0);

  await application.fillRequired();

  await application.submit();

  await expect(application.successDialog).toBeVisible();
  await expect(application.successDialog).toContainText('Wełniane Skarby');

  expect(submitted).toHaveLength(1);
  expect(submitted[0]).toEqual({
    storeName: 'Wełniane Skarby',
    attendedBefore: false,
    mainCategory: 'yarns',
    mainCategoryOther: '',
    preferredStands: [['S2']],
    interestedIfUnavailable: true,
    sponsorshipInterest: null,
    phoneNumber: '+48 600 100 200',
    email: 'sklep@example.com',
    invoiceDetails: 'Wełniane Skarby, ul. Długa 1',
    logoFileName: 'logo.png',
    logoDataUrl: `data:image/png;base64,${LOGO.buffer.toString('base64')}`,
    logoMimeType: 'image/png',
    businessDescription: 'Ręcznie farbowane włóczki.',
    comments: '',
    acceptedStatute: true
  });
});

test('submits a pair of neighbouring stands as one option', async ({ application, submitted }) => {
  await application.fillRequired();
  await application.addNeighbouringStand();
  await application.selectStand('S3');

  await expect(application.standOptions).toContainText('Option 1: S2 + S3');

  await application.submit();

  await expect(application.successDialog).toBeVisible();

  expect(submitted).toHaveLength(1);
  expect(submitted[0]).toMatchObject({ preferredStands: [['S2', 'S3']] });
});

test('requires the category name when "Other" is chosen', async ({ application, submitted }) => {
  await application.fillRequired();
  await application.answer('MAIN category', 'Other').check();

  await application.submit();

  await expect(application.page.getByText('Enter the main product category.')).toBeVisible();

  expect(submitted).toHaveLength(0);
});

test('submits the category name given for "Other"', async ({ application, submitted }) => {
  await application.fillRequired();
  await application.answer('MAIN category', 'Other').check();
  await application.otherCategory.fill('Ręcznie robione szydełka');

  await application.submit();

  await expect(application.successDialog).toBeVisible();

  expect(submitted).toHaveLength(1);
  expect(submitted[0]).toMatchObject({ mainCategory: 'other', mainCategoryOther: 'Ręcznie robione szydełka' });
});

test('keeps the draft after reloading the page', async ({ application }) => {
  await application.storeName.fill('Wełniane Skarby');
  await application.answer('MAIN category', 'Yarns').check();
  await application.selectStand('S2');

  await application.page.reload();

  await expect(application.storeName).toHaveValue('Wełniane Skarby');
  await expect(application.answer('MAIN category', 'Yarns')).toBeChecked();
  await expect(application.standsCounter).toHaveText('1 of 3 selected');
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
