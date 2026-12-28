import { expect, test } from './fixtures.ts';

test('checks tickets band', async ({ page, isMobile, setToggles, setTicketPrices }) => {
  test.skip(isMobile, 'the ticket band is rendered on desktop only');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles({ tickets: { enabled: true } });
  await setTicketPrices({ promoEnabled: false });
  await page.addInitScript(() => localStorage.setItem('isBuyLinkVisited', 'true'));

  await page.goto('/home');

  await expect(page.locator('#tickets')).toHaveScreenshot('tickets-band.png');
});
