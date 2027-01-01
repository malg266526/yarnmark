import { expect, MENU_SNAPSHOT_TOGGLES, test } from './fixtures.ts';

const TALL_DESKTOP_VIEWPORT = { width: 1280, height: 1000 };
const OPEN_PHONE_MENU_WIDTH = '240px';

test('opens the terms from the menu', async ({ page, isMobile }) => {
  await page.goto('/home');

  if (isMobile) {
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
  }

  await page.getByRole('link', { name: 'Statute' }).click();

  await expect(page.getByText('Krakoski Yarnmark regulations')).toBeVisible();
});

test('sends the first menu link to the core info band and closes the phone menu', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'the core info band replaces the navigation band on phones only');

  await page.goto('/home');

  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.getByRole('link', { name: 'What? Where? How?' }).click();

  await expect(page).toHaveURL(/\/home#coreInfo$/);
  await expect(page.locator('#coreInfo')).toBeInViewport();
  await expect
    .poll(async () => (await page.getByRole('navigation').boundingBox())?.x ?? 0)
    .toBeGreaterThanOrEqual(page.viewportSize()!.width);
});

test('closes the phone menu with the close button', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'the desktop menu is always visible');

  await page.goto('/home');

  const menuButton = page.getByRole('button', { name: 'Menu', exact: true });
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');

  await menuButton.click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');

  await page.getByRole('button', { name: 'Collapse menu' }).click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  await expect
    .poll(async () => (await page.getByRole('navigation').boundingBox())?.x ?? 0)
    .toBeGreaterThanOrEqual(page.viewportSize()!.width);
});

test('checks collapsed menu', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone menu has a different layout');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles(MENU_SNAPSHOT_TOGGLES);

  await page.setViewportSize(TALL_DESKTOP_VIEWPORT);
  await page.goto('/home');

  await expect(page.getByRole('navigation')).toHaveScreenshot('menu-collapsed.png');
});

test('checks expanded menu', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone menu has a different layout');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles(MENU_SNAPSHOT_TOGGLES);

  await page.setViewportSize(TALL_DESKTOP_VIEWPORT);
  await page.goto('/home');

  await page.getByRole('button', { name: 'Expand menu' }).click();

  await expect(page.getByRole('button', { name: 'Collapse menu' })).toBeVisible();
  await expect(page.getByRole('navigation')).toHaveScreenshot('menu-expanded.png');
});

test('dims the page behind the open phone menu', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'the curtain is rendered on phones only');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.goto('/statutes');

  await page.getByRole('button', { name: 'Menu', exact: true }).click();

  const menu = page.getByRole('navigation');
  await expect(menu).toHaveCSS('width', OPEN_PHONE_MENU_WIDTH);

  const menuBox = await menu.boundingBox();
  const viewport = page.viewportSize();

  await expect(page).toHaveScreenshot('page-behind-phone-menu.png', {
    clip: { x: 0, y: 0, width: menuBox!.x, height: viewport!.height }
  });
});
