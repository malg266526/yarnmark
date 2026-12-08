import { expect, test } from '@playwright/test';

test('checks invitation card', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.goto('/home');

  await expect(
    page.getByText('We heartily invite you for IV edition of yarn fair in capital of Malopolska!')
  ).toBeVisible();
  await expect(page).toHaveScreenshot('invitation-card.png');
});
