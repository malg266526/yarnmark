import { expect, test } from '@playwright/test';

const ADMIN_SESSION_STORAGE_KEY = 'admin-session';
const ADMIN_SESSION = { token: 'test-token', user: { permissions: [] } };

test('checks layout summary and finance panels', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the editor is a desktop tool');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.addInitScript(
    ([key, session]) => localStorage.setItem(key, session),
    [ADMIN_SESSION_STORAGE_KEY, JSON.stringify(ADMIN_SESSION)]
  );
  await page.route('**/api/vendors/assigned-stands', (route) => {
    route.fulfill({ json: { entries: [] } });
  });

  await page.goto('/admin/editor');

  await expect(page.getByRole('region', { name: 'Layout summary' })).toHaveScreenshot('layout-summary-panel.png');
  await expect(page.getByRole('region', { name: 'Financial summary' })).toHaveScreenshot('layout-finance-panel.png');
});
