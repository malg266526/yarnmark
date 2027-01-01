import { expect, MENU_SNAPSHOT_TOGGLES, test } from './fixtures.ts';

test('shows bus and car access', async ({ page, isMobile }) => {
  test.skip(isMobile, 'LocationBand is not rendered on phones');

  await page.goto('/home');

  await page.getByRole('button', { name: 'How to get to us?' }).click();

  await expect(page.getByText('Accessible by car')).toBeVisible();
});

test('checks location card texts', async ({ page, isMobile }) => {
  test.skip(isMobile, 'LocationBand is not rendered on phones');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.goto('/home');

  const toggle = page.getByRole('button', { name: 'How to get to us?' });
  await toggle.click();

  await expect(toggle).toHaveScreenshot('location-toggle.png');
  await expect(page.getByText('Accessible by car', { exact: true })).toHaveScreenshot('location-car-title.png');
});

test('checks location band', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'LocationBand is not rendered on phones');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles(MENU_SNAPSHOT_TOGGLES);

  await page.goto('/home');

  await expect(page.locator('#location')).toHaveScreenshot('location-band.png', {
    mask: [page.getByTitle('How to get to the fair with Google Maps')]
  });
});
