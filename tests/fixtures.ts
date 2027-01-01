import { type BrowserContext, type Page, test as base } from '@playwright/test';
import { ApplicationPage } from './application-page.ts';
import { WorkshopApplicationPage } from './workshop-application-page.ts';
import type { BandsToggles, TicketsToggles } from '@/configs/toggles.ts';
import type { TicketPrices } from '@/pages/main-page/bands/ticket/ticketsConfig.ts';

const LANGUAGE_STORAGE_KEY = 'language';
const TOGGLES_FILE = '**/src/configs/toggles.ts*';
const TICKETS_CONFIG_FILE = '**/src/pages/main-page/bands/ticket/ticketsConfig.ts*';

const DEFAULT_BANDS_TOGGLES: typeof BandsToggles = {
  foodEnabled: false,
  hallMapEnabled: false,
  ticketEnabled: false,
  cruiseEnabled: false,
  workshopsEnabled: false,
  workshopsScheduleEnabled: false,
  vendorsEnabled: false,
  afterEnabled: false,
  goldenPretzelEnabled: false,
  teamAndPartnersEnabled: false
};

const DEFAULT_TICKETS_TOGGLES: typeof TicketsToggles = {
  enabled: false,
  workshopTickets: false,
  afterTickets: false
};

const DEFAULT_TICKET_PRICES: typeof TicketPrices = {
  regular: 32,
  promo: 28,
  promoEnabled: false
};

type OpenStatutes = (browserLanguage: string, savedLanguage?: string) => Promise<Page>;
type ChangedToggles = {
  bands?: Partial<typeof BandsToggles>;
  tickets?: Partial<typeof TicketsToggles>;
};
export type SetToggles = (changedToggles: ChangedToggles) => Promise<void>;
type SetTicketPrices = (changedPrices: Partial<typeof TicketPrices>) => Promise<void>;

const createTogglesFile = (bandsToggles: typeof BandsToggles, ticketsToggles: typeof TicketsToggles) => `
  export const TicketsToggles = ${JSON.stringify(ticketsToggles)};
  export const BandsToggles = ${JSON.stringify(bandsToggles)};
`;

const createTicketsConfigFile = (ticketPrices: typeof TicketPrices) => `
  export const TicketPrices = ${JSON.stringify(ticketPrices)};
`;

const routeToggles = async (target: BrowserContext | Page, changedToggles: ChangedToggles = {}) => {
  await target.route(TOGGLES_FILE, (route) =>
    route.fulfill({
      contentType: 'text/javascript',
      body: createTogglesFile(
        { ...DEFAULT_BANDS_TOGGLES, ...changedToggles.bands },
        { ...DEFAULT_TICKETS_TOGGLES, ...changedToggles.tickets }
      )
    })
  );
};

const routeTicketPrices = async (target: BrowserContext | Page, changedPrices: Partial<typeof TicketPrices> = {}) => {
  await target.route(TICKETS_CONFIG_FILE, (route) =>
    route.fulfill({
      contentType: 'text/javascript',
      body: createTicketsConfigFile({ ...DEFAULT_TICKET_PRICES, ...changedPrices })
    })
  );
};

const routeDefaultConfigs = async (context: BrowserContext) => {
  await routeToggles(context);
  await routeTicketPrices(context);
};

export const MENU_SNAPSHOT_TOGGLES: ChangedToggles = {
  bands: {
    workshopsEnabled: true,
    vendorsEnabled: true,
    afterEnabled: false,
    teamAndPartnersEnabled: true,
    foodEnabled: false,
    hallMapEnabled: true
  },
  tickets: { enabled: false, workshopTickets: true }
};

export const test = base.extend<{
  defaultConfigs: void;
  submitted: unknown[];
  application: ApplicationPage;
  workshopSubmitted: unknown[];
  workshopApplication: WorkshopApplicationPage;
  openStatutes: OpenStatutes;
  setToggles: SetToggles;
  setTicketPrices: SetTicketPrices;
}>({
  defaultConfigs: [
    async ({ context }, provide) => {
      await routeDefaultConfigs(context);
      await provide();
    },
    { auto: true }
  ],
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
  workshopSubmitted: async ({ page }, provide) => {
    const workshopSubmitted: unknown[] = [];

    await page.route('**/api/workshops', (route) => {
      workshopSubmitted.push(route.request().postDataJSON());

      route.fulfill({
        status: 201,
        json: { submittedAt: '2027-03-01T10:00:00.000Z' }
      });
    });

    await provide(workshopSubmitted);
  },
  workshopApplication: async ({ page }, provide) => {
    const workshopApplication = new WorkshopApplicationPage(page);
    await workshopApplication.goto();

    await provide(workshopApplication);
  },
  openStatutes: async ({ browser }, provide) => {
    const contexts: BrowserContext[] = [];

    await provide(async (browserLanguage, savedLanguage) => {
      const context = await browser.newContext({ locale: browserLanguage });
      contexts.push(context);
      await routeDefaultConfigs(context);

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
    await provide((changedToggles) => routeToggles(page, changedToggles));
  },
  setTicketPrices: async ({ page }, provide) => {
    await provide((changedPrices) => routeTicketPrices(page, changedPrices));
  }
});

export { expect } from '@playwright/test';
