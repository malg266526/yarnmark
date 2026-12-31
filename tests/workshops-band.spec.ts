import { expect, test } from './fixtures.ts';

const SHOP_URLS = 'https://wloczykijki.pl/**';
const SPLOTKA_TICKET_URL = 'https://wloczykijki.pl/pl/p/SPLOTKA-Warsztaty-Tkana-Makatka-ze-Splotka-SOBOTA/3905';

test('checks workshops band', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#workshops')).toHaveScreenshot('workshops-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});

test('checks workshops band on phone', async ({ page, isMobile, setToggles }) => {
  test.skip(!isMobile, 'the desktop layout is checked by the workshops band test');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  const band = page.locator('#workshops');
  await band.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  await expect
    .poll(() =>
      band.locator('img').evaluateAll((images) => images.every((image) => (image as HTMLImageElement).complete))
    )
    .toBe(true);

  await expect(band).toHaveScreenshot('workshops-band-phone.png', {
    stylePath: 'tests/styles/hide-header.css'
  });
});

test('checks workshops schedule', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles({ bands: { workshopsEnabled: true, workshopsScheduleEnabled: true } });

  await page.goto('/home');

  await page.getByRole('tab', { name: 'Workshops schedule' }).click();
  await page.evaluate(() => document.fonts.ready);

  await expect(page.getByRole('tab', { name: 'Saturday' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tablist').first().locator('..')).toHaveScreenshot('workshops-schedule.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});

test('checks workshops schedule on phone', async ({ page, isMobile, setToggles }) => {
  test.skip(!isMobile, 'the desktop layout is checked by the workshops schedule test');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await setToggles({ bands: { workshopsEnabled: true, workshopsScheduleEnabled: true } });

  await page.goto('/home');

  await page.getByRole('tab', { name: 'Workshops schedule' }).click();
  await page.evaluate(() => document.fonts.ready);

  await expect(page.getByRole('tab', { name: 'Saturday' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#schedule')).toHaveScreenshot('workshops-schedule-phone.png', {
    stylePath: 'tests/styles/hide-header.css'
  });
});

test('shows the whole rooms map on phone', async ({ page, isMobile, setToggles }) => {
  test.skip(!isMobile, 'the map was cut off only on phone');

  await setToggles({ bands: { workshopsEnabled: true, workshopsScheduleEnabled: true } });

  await page.goto('/home');

  await page.getByRole('tab', { name: 'Workshops rooms map' }).click();

  const map = page.locator('#schedule img');
  await map.scrollIntoViewIfNeeded();

  await expect(map).toBeInViewport({ ratio: 1 });
});

test('opens the workshop ticket from the card', async ({ page, context, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');

  await context.route(SHOP_URLS, (route) => route.fulfill({ contentType: 'text/html', body: '' }));
  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  const popup = page.waitForEvent('popup');
  await page.locator('#workshops').getByRole('button', { name: 'Buy a ticket' }).first().click();

  await expect(await popup).toHaveURL(SPLOTKA_TICKET_URL);
});

test('keeps the description closed when buying from the card', async ({ page, context, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');

  await context.route(SHOP_URLS, (route) => route.fulfill({ contentType: 'text/html', body: '' }));
  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  const popup = page.waitForEvent('popup');
  await page.locator('#workshops').getByRole('button', { name: 'Buy a ticket' }).first().click();
  await popup;

  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('opens the workshop ticket from the description', async ({ page, context, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');

  await context.route(SHOP_URLS, (route) => route.fulfill({ contentType: 'text/html', body: '' }));
  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  await page.locator('#workshops').getByRole('button', { name: 'Tkana makatka ze splotką' }).click();

  const popup = page.waitForEvent('popup');
  await page.getByRole('dialog').getByRole('button', { name: 'Buy a ticket' }).click();

  await expect(await popup).toHaveURL(SPLOTKA_TICKET_URL);
});

test('opens the workshop ticket from the card on phone', async ({ page, context, isMobile, setToggles }) => {
  test.skip(!isMobile, 'the desktop layout is different');

  await context.route(SHOP_URLS, (route) => route.fulfill({ contentType: 'text/html', body: '' }));
  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  const popup = page.waitForEvent('popup');
  await page.locator('#workshops').getByRole('button', { name: 'Buy a ticket' }).first().click();

  await expect(await popup).toHaveURL(SPLOTKA_TICKET_URL);
});

test('keeps the card collapsed when buying on phone', async ({ page, context, isMobile, setToggles }) => {
  test.skip(!isMobile, 'the desktop layout is different');

  await context.route(SHOP_URLS, (route) => route.fulfill({ contentType: 'text/html', body: '' }));
  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  const popup = page.waitForEvent('popup');
  await page.locator('#workshops').getByRole('button', { name: 'Buy a ticket' }).first().click();
  await popup;

  await expect(page.getByText('What will you learn?')).toHaveCount(0);
});

test('opens the description with the keyboard', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');

  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  const buyButton = page.locator('#workshops').getByRole('button', { name: 'Buy a ticket' }).first();
  const title = page.locator('#workshops').getByRole('button', { name: 'Tkana makatka ze splotką' });

  await buyButton.focus();
  await page.keyboard.press('Tab');
  await expect(title).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog', { name: 'Tkana makatka ze splotką' })).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(title).toBeFocused();
});

test('expands and collapses the card with the keyboard on phone', async ({ page, isMobile, setToggles }) => {
  test.skip(!isMobile, 'the desktop layout is different');

  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  const band = page.locator('#workshops');
  const title = band.getByRole('button', { name: 'Tkana makatka ze splotką' });

  await title.focus();
  await page.keyboard.press('Enter');
  await expect(band.getByText('What will you learn?')).toBeVisible();
  await expect(band.getByRole('button', { name: 'Go back' })).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(band.getByRole('button', { name: 'Close' })).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(band.getByText('What will you learn?')).toHaveCount(0);
  await expect(title).toBeFocused();
});

test('opens the description by clicking anywhere on the card', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');

  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  const photo = page.locator('#workshops').getByRole('img', { name: 'Tkana makatka ze splotką' });
  await photo.scrollIntoViewIfNeeded();
  const photoBox = (await photo.boundingBox())!;
  await page.mouse.click(photoBox.x + photoBox.width / 2, photoBox.y + photoBox.height / 2);

  await expect(page.getByRole('dialog', { name: 'Tkana makatka ze splotką' })).toBeVisible();
});

test('closes the description with the close button', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');

  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  await page.locator('#workshops').getByRole('button', { name: 'Tkana makatka ze splotką' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Close' }).click();

  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('names the section arrows in the description', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');

  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  await page.locator('#workshops').getByRole('button', { name: 'Tkana makatka ze splotką' }).click();

  const learnArrow = page.getByRole('dialog').getByRole('button', { name: 'What will you learn?' });
  await expect(learnArrow).toHaveAttribute('aria-expanded', 'false');

  await learnArrow.click();
  await expect(learnArrow).toHaveAttribute('aria-expanded', 'true');
});

test('names the section arrows in the expanded card on phone', async ({ page, isMobile, setToggles }) => {
  test.skip(!isMobile, 'the desktop layout is different');

  await setToggles({ bands: { workshopsEnabled: true } });

  await page.goto('/home');

  const band = page.locator('#workshops');
  await band.getByRole('button', { name: 'Tkana makatka ze splotką' }).click();

  const learnArrow = band.getByRole('button', { name: 'What will you learn?' });
  await expect(learnArrow).toHaveAttribute('aria-expanded', 'false');

  await learnArrow.click();
  await expect(learnArrow).toHaveAttribute('aria-expanded', 'true');
});
