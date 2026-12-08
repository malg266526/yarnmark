import { expect, test } from '@playwright/test';

test('checks invitation card', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.goto('/home');

  await expect(page.getByText('We heartily invite you')).toBeVisible();
  await expect(page).toHaveScreenshot('invitation-card.png');
});
