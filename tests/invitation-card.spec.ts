import { expect, test } from '@playwright/test';

test('checks invitation band', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.goto('/home');

  await expect(
    page.getByText('We heartily invite you for IV edition of yarn fair in capital of Malopolska!')
  ).toBeVisible();
  await expect(page.locator('#invitation')).toHaveScreenshot('invitation-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});

test('checks invitation card on phone', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'the desktop layout is checked by the invitation band test');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.goto('/home');

  await expect(
    page.getByText('We heartily invite you for IV edition of yarn fair in capital of Malopolska!')
  ).toBeVisible();
  await expect(page.locator('#invitationCard')).toHaveScreenshot('invitation-card.png');
});
