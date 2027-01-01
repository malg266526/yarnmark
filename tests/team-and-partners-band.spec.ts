import { expect, type SetToggles, test } from './fixtures.ts';
import type { Page } from '@playwright/test';

test('checks team and partners band', async ({ page, isMobile, setToggles }) => {
  test.skip(isMobile, 'the phone layout is different');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.addInitScript(() => {
    Math.random = () => 0;
  });

  await setToggles({ bands: { teamAndPartnersEnabled: true } });
  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#teamAndPartners')).toHaveScreenshot('team-and-partners-band.png', {
    stylePath: 'tests/styles/hide-menu.css'
  });
});

test('checks team and partners band on phone', async ({ page, isMobile, setToggles }) => {
  test.skip(!isMobile, 'the desktop layout is checked by the team and partners band test');
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  await page.addInitScript(() => {
    Math.random = () => 0;
  });

  await setToggles({ bands: { teamAndPartnersEnabled: true } });
  await page.goto('/home');

  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator('#teamAndPartners')).toHaveScreenshot('team-and-partners-band-phone.png', {
    stylePath: 'tests/styles/hide-header.css'
  });
});

test('shows the clicked organizer in the details card', async ({ page, setToggles }) => {
  await page.addInitScript(() => {
    Math.random = () => 0;
  });
  await setToggles({ bands: { teamAndPartnersEnabled: true } });
  await page.goto('/home');
  const band = page.locator('#teamAndPartners');
  const cardInstagram = band.getByRole('link', { name: /^@/ });
  await expect(cardInstagram).toHaveText('@evvoola');

  await band.getByRole('button', { name: /Karo/ }).click();

  await expect(cardInstagram).toHaveText('@pannaodszydelka');
});

const openTeamBand = async (page: Page, setToggles: SetToggles) => {
  await setToggles({ bands: { teamAndPartnersEnabled: true } });
  await page.addInitScript(() => {
    Math.random = () => 0;
  });
  await page.goto('/home');

  return page.locator('#teamAndPartners');
};

test('shows the English title and description of Ewa', async ({ page, setToggles }) => {
  const band = await openTeamBand(page, setToggles);

  await band.getByRole('button', { name: /Ewa/ }).click();

  await expect(band.getByText('Chancellor of Law & Vendor Pacts', { exact: true })).toHaveCount(2);
  await expect(
    band.getByText(
      'Guardian of the code and justice. She draws up pacts with the vendors and ensures everyone abides by the letter of the law.',
      { exact: true }
    )
  ).toBeVisible();
});

test('shows the English title and description of Karo', async ({ page, setToggles }) => {
  const band = await openTeamBand(page, setToggles);

  await band.getByRole('button', { name: /Karo/ }).click();

  await expect(band.getByText('Grand Envoy & Mistress of Feasts', { exact: true })).toHaveCount(2);
  await expect(
    band.getByText(
      "The Keep's emissary, holding alliances with the stallholders in one hand and tidings carried out into the world in the other. She watches over the market's pacts and ensures that, after the day's labours, a legendary feast awaits.",
      { exact: true }
    )
  ).toBeVisible();
});

test('shows the English title and description of Małgo', async ({ page, setToggles }) => {
  const band = await openTeamBand(page, setToggles);

  await band.getByRole('button', { name: /Małgo/ }).click();

  await expect(band.getByText('Grand Maester of Digital Scrolls', { exact: true })).toHaveCount(2);
  await expect(
    band.getByText(
      'She wields technologies of which others only whisper. She ensures that the digital heart of Yarnmark never stops beating.',
      { exact: true }
    )
  ).toBeVisible();
});

test('shows the English title and description of Dagmara', async ({ page, setToggles }) => {
  const band = await openTeamBand(page, setToggles);

  await band.getByRole('button', { name: /Dagmara/ }).click();

  await expect(band.getByText('Treasurer & Mistress of Studies', { exact: true })).toHaveCount(2);
  await expect(
    band.getByText(
      "She safeguards Yarnmark's gold, ensuring every coin is spent wisely and according to plan. As Mistress of Studies, she provides a place for apprentices and journeymen to learn, practise and master their craft.",
      { exact: true }
    )
  ).toBeVisible();
});

test('shows the English title and description of Justyna', async ({ page, setToggles }) => {
  const band = await openTeamBand(page, setToggles);

  await band.getByRole('button', { name: /Justyna/ }).click();

  await expect(band.getByText('Steward of Storehouses & Royal Roads', { exact: true })).toHaveCount(2);
  await expect(
    band.getByText(
      "Steward of the Merchants' Guild, she cares for the carrier pigeons and the royal roads. She prepares the keepsakes that await every guest at the gates of the Keep.",
      { exact: true }
    )
  ).toBeVisible();
});

test('organizer photos fit their columns and never overlap', async ({ page, setToggles }) => {
  const band = await openTeamBand(page, setToggles);

  for (const width of [320, 641, 768, 1025, 1077, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(band.locator('button img')).toHaveCount(5);

    const boxes = await band
      .locator('button img')
      .evaluateAll((imgs) => imgs.map((img) => img.getBoundingClientRect().toJSON()));

    for (let first = 0; first < boxes.length; first++)
      for (let second = first + 1; second < boxes.length; second++) {
        const overlapX =
          Math.min(boxes[first].x + boxes[first].width, boxes[second].x + boxes[second].width) -
          Math.max(boxes[first].x, boxes[second].x);
        const overlapY =
          Math.min(boxes[first].y + boxes[first].height, boxes[second].y + boxes[second].height) -
          Math.max(boxes[first].y, boxes[second].y);
        expect(overlapX <= 0 || overlapY <= 0, `organizer photos overlap at ${width}px: ${overlapX}x${overlapY}`).toBe(
          true
        );
      }
  }
});
