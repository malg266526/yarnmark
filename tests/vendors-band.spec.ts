import { expect, test, type Page } from '@playwright/test';

const TEST_LOGO_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="#793b3b"/></svg>';

const VENDORS = [
  { storeName: 'Alpaka Yarn Studio', logoUrl: '/assets/test-vendor-logo-a.svg' },
  { storeName: 'Bobine Fiber Art', logoUrl: '/assets/test-vendor-logo-b.svg' }
];

const stubVendorsApi = (page: Page, onAssignedStandsCall?: () => void) => {
  page.route('**/api/vendors/assigned-stands', (route) => {
    onAssignedStandsCall?.();
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ entries: VENDORS.map((vendor, index) => [String(index), vendor]) })
    });
  });

  VENDORS.forEach((vendor) =>
    page.route(`**${vendor.logoUrl}`, (route) => route.fulfill({ contentType: 'image/svg+xml', body: TEST_LOGO_SVG }))
  );
};

test('checks vendors band', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  stubVendorsApi(page);
  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#vendors').getByRole('img')).toHaveCount(2);
  await expect(page.locator('#vendors')).toHaveScreenshot('vendors-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});

test('checks vendors band on phone', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'the desktop layout is checked by the vendors band test');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  stubVendorsApi(page);
  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  const title = page
    .getByText('Vendors', { exact: true })
    .filter({ visible: true })
    .locator('xpath=self::*[not(ancestor-or-self::a)]');
  await expect(title).toHaveCount(1);
  await expect(page.locator('#vendors').getByRole('img')).toHaveCount(2);

  await expect(title.locator('..')).toHaveScreenshot('vendors-band-title-phone.png');
  await expect(page.locator('#vendors')).toHaveScreenshot('vendors-band-phone.png');
});

test('shows the vendor name tooltip on click and keyboard focus', async ({ page, isMobile }) => {
  test.skip(isMobile, 'a touch tap fires mouse events around the tap unlike a real desktop mouse');

  stubVendorsApi(page);
  await page.goto('/home');

  const logo = page.getByRole('button', { name: 'Alpaka Yarn Studio' });
  const tooltip = page.getByText('Alpaka Yarn Studio', { exact: true });

  await expect(tooltip).toHaveCount(0);

  await logo.focus();
  await expect(tooltip).toBeVisible();

  await logo.blur();
  await expect(tooltip).toHaveCount(0);

  await logo.click();
  await expect(tooltip).toBeVisible();
});

test('requests vendors only once on phone', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'only the phone layout used to request vendors more than once');

  let assignedStandsCalls = 0;
  stubVendorsApi(page, () => assignedStandsCalls++);
  await page.goto('/home');

  await expect(page.locator('#vendors').getByRole('img')).toHaveCount(2);
  expect(assignedStandsCalls).toBe(1);
});
