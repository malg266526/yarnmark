import { expect, test } from './fixtures.ts';

test('links buy ticket to the ticket shop when tickets are enabled', async ({ page, setToggles }) => {
  await setToggles({ tickets: { enabled: true } });

  await page.goto('/home');

  await expect(page.locator('#tickets').getByRole('link', { name: 'Buy a ticket', exact: true })).toHaveAttribute(
    'href',
    'https://wloczykijki.pl/pl/c/Krakoski-Yarnmark-bilety/357'
  );
});

test('disables buy ticket button when tickets are disabled', async ({ page, setToggles }) => {
  await setToggles({ tickets: { enabled: false } });

  await page.goto('/home');

  await expect(page.locator('#tickets').getByRole('button', { name: 'Buy a ticket', exact: true })).toBeDisabled();
});

test('keeps buy ticket straight when it was already clicked', async ({ page, setToggles }) => {
  await setToggles({ tickets: { enabled: true } });
  await page.addInitScript(() => localStorage.setItem('isBuyLinkVisited', 'true'));

  await page.goto('/home');

  await expect(page.locator('#tickets').getByRole('link', { name: 'Buy a ticket', exact: true })).toHaveCSS(
    'transform',
    'none'
  );
});

test('shows ticket price when tickets are enabled', async ({ page, setToggles }) => {
  await setToggles({ tickets: { enabled: true } });

  await page.goto('/home');

  await expect(page.getByText('32 zł', { exact: true })).toBeVisible();
});

test('hides ticket price when tickets are disabled', async ({ page, setToggles }) => {
  await setToggles({ tickets: { enabled: false } });

  await page.goto('/home');

  await expect(page.locator('#tickets').getByRole('button', { name: 'Buy a ticket', exact: true })).toBeVisible();
  await expect(page.getByText('32 zł', { exact: true })).toHaveCount(0);
});

test('shows promo price next to crossed out regular price when promo is enabled', async ({
  page,
  setToggles,
  setTicketPrices
}) => {
  await setToggles({ tickets: { enabled: true } });
  await setTicketPrices({ promoEnabled: true });

  await page.goto('/home');

  await expect(page.getByText('28 zł', { exact: true })).toBeVisible();
  await expect(page.getByText('32 zł', { exact: true })).toHaveCSS('text-decoration-line', 'line-through');
  await expect(page.getByText('Promo price until the end of February', { exact: true })).toBeVisible();
});

test('shows only regular price when promo is disabled', async ({ page, setToggles, setTicketPrices }) => {
  await setToggles({ tickets: { enabled: true } });
  await setTicketPrices({ promoEnabled: false });

  await page.goto('/home');

  await expect(page.getByText('32 zł', { exact: true })).toHaveCSS('text-decoration-line', 'none');
  await expect(page.getByText('28 zł', { exact: true })).toHaveCount(0);
  await expect(page.getByText('Promo price until the end of February', { exact: true })).toHaveCount(0);
});

test('shows where to buy tickets when tickets are enabled', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the ticket band is rendered on desktop only');

  await setToggles({ tickets: { enabled: true } });

  await page.goto('/home');

  await expect(
    page.getByText(
      'You can buy an entry ticket to Krakoski Yarnmark on the official website of the store włóczykijki.pl!'
    )
  ).toBeVisible();
});

test('shows tickets coming soon when tickets are disabled', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the ticket band is rendered on desktop only');

  await setToggles({ tickets: { enabled: false } });

  await page.goto('/home');

  await expect(
    page.getByText(
      "We're already preparing the next edition! Tickets coming soon, and we'll announce the start of sales on our Instagram."
    )
  ).toBeVisible();
});

test('links to the ticket shop in navigation band when tickets are enabled', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the navigation band is rendered on desktop only');

  await setToggles({ tickets: { enabled: true } });

  await page.goto('/home');

  await expect(page.getByRole('link', { name: 'Yarnmark ticket', exact: true })).toHaveAttribute(
    'href',
    'https://wloczykijki.pl/pl/c/Krakoski-Yarnmark-bilety/357'
  );
});

test('disables tickets button in navigation band when tickets are disabled', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the navigation band is rendered on desktop only');

  await setToggles({ tickets: { enabled: false } });

  await page.goto('/home');

  await expect(page.getByRole('button', { name: 'Yarnmark ticket', exact: true })).toBeDisabled();
});

test('enables entrance tickets in menu when tickets are enabled', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone menu has a different layout');

  await setToggles({ tickets: { enabled: true } });

  await page.goto('/home');

  await expect(page.getByRole('link', { name: 'Entrance tickets' })).toBeEnabled();
});

test('disables entrance tickets in menu when tickets are disabled', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone menu has a different layout');

  await setToggles({ tickets: { enabled: false } });

  await page.goto('/home');

  await expect(page.getByRole('link', { name: 'Entrance tickets' })).toBeDisabled();
});

test('enables workshops tickets in menu when they are enabled', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone menu has a different layout');

  await setToggles({ tickets: { workshopTickets: true } });

  await page.goto('/home');

  await expect(page.getByRole('link', { name: 'Workshops tickets' })).toBeEnabled();
});

test('disables workshops tickets in menu when they are disabled', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone menu has a different layout');

  await setToggles({ tickets: { workshopTickets: false } });

  await page.goto('/home');

  await expect(page.getByRole('link', { name: 'Workshops tickets' })).toBeDisabled();
});

test('enables after tickets link when they are enabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { afterEnabled: true }, tickets: { afterTickets: true } });

  await page.goto('/home');

  await expect(page.locator('#after').getByRole('link', { name: 'Buy a ticket' })).toBeEnabled();
});

test('disables after tickets link when they are disabled', async ({ page, setToggles }) => {
  await setToggles({ bands: { afterEnabled: true }, tickets: { afterTickets: false } });

  await page.goto('/home');

  await expect(page.locator('#after').getByRole('link', { name: 'Buy a ticket' })).toBeDisabled();
});

test('enables tickets link in core info when tickets are enabled', async ({ page, isMobile, setToggles }) => {
  test.skip(!isMobile, 'the core info band is rendered on phones only');

  await setToggles({ tickets: { enabled: true } });

  await page.goto('/home');

  const link = page.locator('#coreInfo').getByRole('link', { name: /Buy tickets/ });
  await expect(link).toHaveAttribute('href', 'https://wloczykijki.pl/pl/c/Krakoski-Yarnmark-bilety/357');
  await expect(link).toHaveAttribute('target', '_blank');
});

test('shows tickets text without a link in core info when tickets are disabled', async ({
  page,
  isMobile,
  setToggles
}) => {
  test.skip(!isMobile, 'the core info band is rendered on phones only');

  await setToggles({ tickets: { enabled: false } });

  await page.goto('/home');

  const band = page.locator('#coreInfo');
  await expect(band.getByText('Buy tickets to the fair and workshops')).toBeVisible();
  await expect(band.getByRole('link', { name: /Buy tickets/ })).toHaveCount(0);
});
