import { expect, test } from './fixtures.ts';

test('shows vendors band when it is enabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { vendorsEnabled: true } });

  await page.goto('/home');

  await expect(page.locator('#vendors')).toBeVisible();
});

test('hides vendors band when it is disabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { vendorsEnabled: false } });

  await page.goto('/home');

  await expect(page.locator('#patterns')).toBeVisible();
  await expect(page.locator('#vendors')).toHaveCount(0);
});

test('shows workshops band when it is enabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  await expect(page.locator('#workshops')).toBeVisible();
});

test('hides workshops band when it is disabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { workshopsEnabled: false } });

  await page.goto('/home');

  await expect(page.locator('#patterns')).toBeVisible();
  await expect(page.locator('#workshops')).toHaveCount(0);
});

test('shows workshops schedule when it is enabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { workshopsEnabled: true, workshopsScheduleEnabled: true } });

  await page.goto('/home');

  await expect(page.getByText('Workshops schedule', { exact: true })).toBeVisible();
});

test('hides workshops schedule when it is disabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { workshopsEnabled: true, workshopsScheduleEnabled: false } });

  await page.goto('/home');

  await expect(page.locator('#workshops')).toBeVisible();
  await expect(page.getByText('Workshops schedule', { exact: true })).toHaveCount(0);
});

test('shows cruise band when it is enabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { cruiseEnabled: true } });

  await page.goto('/home');

  await expect(page.locator('#cruise')).toBeVisible();
});

test('hides cruise band when it is disabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { cruiseEnabled: false } });

  await page.goto('/home');

  await expect(page.locator('#patterns')).toBeVisible();
  await expect(page.locator('#cruise')).toHaveCount(0);
});

test('shows after band when it is enabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { afterEnabled: true } });

  await page.goto('/home');

  await expect(page.locator('#after')).toBeVisible();
});

test('hides after band when it is disabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { afterEnabled: false } });

  await page.goto('/home');

  await expect(page.locator('#patterns')).toBeVisible();
  await expect(page.locator('#after')).toHaveCount(0);
});

test('shows golden pretzel band when it is enabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { goldenPretzelEnabled: true } });

  await page.goto('/home');

  await expect(page.locator('#goldenPretzel')).toBeVisible();
});

test('hides golden pretzel band when it is disabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { goldenPretzelEnabled: false } });

  await page.goto('/home');

  await expect(page.locator('#patterns')).toBeVisible();
  await expect(page.locator('#goldenPretzel')).toHaveCount(0);
});

test('shows food band when it is enabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { foodEnabled: true } });

  await page.goto('/home');

  await expect(page.locator('#food')).toBeVisible();
});

test('hides food band when it is disabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { foodEnabled: false } });

  await page.goto('/home');

  await expect(page.locator('#patterns')).toBeVisible();
  await expect(page.locator('#food')).toHaveCount(0);
});

test('shows team and partners band when it is enabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { teamAndPartnersEnabled: true } });

  await page.goto('/home');

  await expect(page.locator('#team-and-partners')).toBeVisible();
});

test('hides team and partners band when it is disabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { teamAndPartnersEnabled: false } });

  await page.goto('/home');

  await expect(page.locator('#patterns')).toBeVisible();
  await expect(page.locator('#team-and-partners')).toHaveCount(0);
});
