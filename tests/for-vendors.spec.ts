import { expect, MENU_SNAPSHOT_TOGGLES, test } from './fixtures.ts';

const VIEWPORT_WITH_TERMS_ROW = { width: 1280, height: 1150 };

test('checks the vendor terms row', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles(MENU_SNAPSHOT_TOGGLES);

  await page.setViewportSize(VIEWPORT_WITH_TERMS_ROW);
  await page.goto('/info-for-vendors');

  await expect(page.getByText('Terms and Conditions for the sale of vendors stands:')).toBeVisible();
  await expect(page).toHaveScreenshot('vendor-terms-row.png');
});
