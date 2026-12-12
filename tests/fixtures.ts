import { type BrowserContext, type Page, test as base } from '@playwright/test';
import { ApplicationPage } from './application-page.ts';
import { BandsToggles, TicketsToggles } from '@/configs/toggles.ts';
import { TicketPrices } from '@/pages/main-page/bands/ticket/ticketsConfig.ts';

const LANGUAGE_STORAGE_KEY = 'language';
const TOGGLES_FILE = '**/src/configs/toggles.ts*';
const TICKETS_CONFIG_FILE = '**/src/pages/main-page/bands/ticket/ticketsConfig.ts*';

type OpenStatutes = (browserLanguage: string, savedLanguage?: string) => Promise<Page>;
type ChangedToggles = {
  bands?: Partial<typeof BandsToggles>;
  tickets?: Partial<typeof TicketsToggles>;
};
type SetToggles = (changedToggles: ChangedToggles) => Promise<void>;
type SetTicketPrices = (changedPrices: Partial<typeof TicketPrices>) => Promise<void>;

const createTogglesFile = (bandsToggles: typeof BandsToggles, ticketsToggles: typeof TicketsToggles) => `
  export const TicketsToggles = ${JSON.stringify(ticketsToggles)};
  export const BandsToggles = ${JSON.stringify(bandsToggles)};
`;

const createTicketsConfigFile = (ticketPrices: typeof TicketPrices) => `
  export const TicketPrices = ${JSON.stringify(ticketPrices)};
`;

export const test = base.extend<{
  submitted: unknown[];
  application: ApplicationPage;
  openStatutes: OpenStatutes;
  setToggles: SetToggles;
  setTicketPrices: SetTicketPrices;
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
  setToggles: async ({ page }, provide) => {
    await provide(async (changedToggles) => {
      const bandsToggles = { ...BandsToggles, ...changedToggles.bands };
      const ticketsToggles = { ...TicketsToggles, ...changedToggles.tickets };

      await page.route(TOGGLES_FILE, (route) =>
        route.fulfill({ contentType: 'text/javascript', body: createTogglesFile(bandsToggles, ticketsToggles) })
      );
    });
  },

  setTicketPrices: async ({ page }, provide) => {
    await provide(async (changedPrices) => {
      const ticketPrices = { ...TicketPrices, ...changedPrices };

      await page.route(TICKETS_CONFIG_FILE, (route) =>
        route.fulfill({ contentType: 'text/javascript', body: createTicketsConfigFile(ticketPrices) })
      );
    });
  }
});

export { expect } from '@playwright/test';
