import { expect, test } from '@playwright/test';

test('checks top of the statutes page', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.goto('/statutes');

  await expect(page.getByRole('heading', { level: 1, name: 'Statute' })).toBeVisible();
  await expect(page).toHaveScreenshot('statutes-top.png');
});
