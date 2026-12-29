import { expect, test } from '@playwright/test';

test('checks last edition band', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.addInitScript(() => {
    Math.random = () => 0;
  });

  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#lastEdition')).toHaveScreenshot('last-edition-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});

test('checks last edition band on phone', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'the desktop layout is checked by the last edition band test');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.addInitScript(() => {
    Math.random = () => 0;
  });

  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#lastEdition')).toHaveScreenshot('last-edition-band-phone.png');
});

test('keeps the side menu from covering the title on a narrow tablet', async ({ page }) => {
  await page.setViewportSize({ width: 641, height: 900 });

  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  const band = page.locator('#lastEdition');
  await band.scrollIntoViewIfNeeded();

  const menuBox = await page.locator('nav').first().boundingBox();
  const titleBox = await band.locator('h2').boundingBox();

  if (!menuBox || !titleBox) {
    throw new Error('side menu or band title not found');
  }

  expect(menuBox.x + menuBox.width).toBeLessThanOrEqual(titleBox.x);
});
