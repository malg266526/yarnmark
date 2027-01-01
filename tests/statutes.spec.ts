import { expect, MENU_SNAPSHOT_TOGGLES, test } from './fixtures.ts';

test('checks top of the statutes page', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles(MENU_SNAPSHOT_TOGGLES);

  await page.goto('/statutes');

  await expect(page.getByRole('heading', { level: 1, name: 'Statute' })).toBeVisible();
  await expect(page).toHaveScreenshot('statutes-top.png');
});
