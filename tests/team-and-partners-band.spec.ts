import { expect, test } from '@playwright/test';

test('checks team and partners band', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.addInitScript(() => {
    Math.random = () => 0;
  });

  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#teamAndPartners')).toHaveScreenshot('team-and-partners-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});

test('checks team and partners band on phone', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'the desktop layout is checked by the team and partners band test');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.addInitScript(() => {
    Math.random = () => 0;
  });

  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#teamAndPartners')).toHaveScreenshot('team-and-partners-band-phone.png', {
    stylePath: 'tests/styles/hide-header.css'
  });
});

test('shows the clicked organizer in the details card', async ({ page }) => {
  await page.addInitScript(() => {
    Math.random = () => 0;
  });
  await page.goto('/home');
  const band = page.locator('#teamAndPartners');
  const cardInstagram = band.getByRole('link', { name: /^@/ });
  await expect(cardInstagram).toHaveText('@evvoola');

  await band.getByRole('button', { name: /Karo/ }).click();

  await expect(cardInstagram).toHaveText('@pannaodszydelka');
});
