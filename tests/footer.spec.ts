import { expect, test } from '@playwright/test';

test('shows contact emails', async ({ page }) => {
  await page.goto('/home');

  const contactEmail = page.getByRole('link', { name: 'krakoski.yarnmark@gmail.com' });
  const marketingEmail = page.getByRole('link', { name: 'Marketing yarnmark.marketing@gmail.com' });
  const workshopsEmail = page.getByRole('link', { name: 'Workshops yarnmark.warsztaty@gmail.com' });

  await expect(contactEmail).toBeVisible();
  await expect(contactEmail).toHaveAttribute('href', 'mailto:krakoski.yarnmark@gmail.com');
  await expect(marketingEmail).toBeVisible();
  await expect(marketingEmail).toHaveAttribute('href', 'mailto:yarnmark.marketing@gmail.com');
  await expect(workshopsEmail).toBeVisible();
  await expect(workshopsEmail).toHaveAttribute('href', 'mailto:yarnmark.warsztaty@gmail.com');
});

test('shows instagram link', async ({ page }) => {
  await page.goto('/home');

  const instagram = page.getByRole('link', { name: '@yarnmark.krk' });

  await expect(instagram).toBeVisible();
  await expect(instagram).toHaveAttribute('href', 'https://www.instagram.com/yarnmark.krk/');
});
