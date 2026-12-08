import { type BrowserContext, type Page, test as base } from '@playwright/test';
import { ApplicationPage } from './application-page.ts';
import { BandsToggles, TicketsToggles } from '@/configs/toggles.ts';

const LANGUAGE_STORAGE_KEY = 'language';
const TOGGLES_FILE = '**/src/configs/toggles.ts*';

type OpenStatutes = (browserLanguage: string, savedLanguage?: string) => Promise<Page>;
type SetBandsToggles = (changedToggles: Partial<typeof BandsToggles>) => Promise<void>;

const createTogglesFile = (bandsToggles: typeof BandsToggles) => `
  export const TicketsToggles = ${JSON.stringify(TicketsToggles)};
  export const BandsToggles = ${JSON.stringify(bandsToggles)};
`;

export const test = base.extend<{
  submitted: unknown[];
  application: ApplicationPage;
  openStatutes: OpenStatutes;
  setBandsToggles: SetBandsToggles;
}>({
  submitted: async ({ page }, provide) => {
    const submitted: unknown[] = [];

    await page.route('**/api/vendors', (route) => {
      submitted.push(route.request().postDataJSON());

      route.fulfill({
        status: 201,
        json: { submittedAt: '2027-03-01T10:00:00.000Z' }
      });
    });

    await provide(submitted);
  },
  application: async ({ page }, provide) => {
    await page.route('**/api/vendors/stands-demand', (route) => {
      route.fulfill({ json: { standDemand: {} } });
    });

    const application = new ApplicationPage(page);
    await application.goto();

    await provide(application);
  },
  openStatutes: async ({ browser }, provide) => {
    const contexts: BrowserContext[] = [];

    await provide(async (browserLanguage, savedLanguage) => {
      const context = await browser.newContext({ locale: browserLanguage });
      contexts.push(context);

      const page = await context.newPage();

      if (savedLanguage) {
        await page.addInitScript(
          ([key, value]) => localStorage.setItem(key, value),
          [LANGUAGE_STORAGE_KEY, savedLanguage]
        );
      }

      await page.goto('/statutes');

      return page;
    });

    for (const context of contexts) {
      await context.close();
    }
  },
  setBandsToggles: async ({ page }, provide) => {
    await provide(async (changedToggles) => {
      const bandsToggles = { ...BandsToggles, ...changedToggles };

      await page.route(TOGGLES_FILE, (route) =>
        route.fulfill({ contentType: 'text/javascript', body: createTogglesFile(bandsToggles) })
      );
    });
  }
});

export { expect } from '@playwright/test';
