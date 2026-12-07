import { test as base, type BrowserContext, type Page } from '@playwright/test';
import { ApplicationPage } from './application-page.ts';

const LANGUAGE_STORAGE_KEY = 'language';

type OpenStatutes = (browserLanguage: string, savedLanguage?: string) => Promise<Page>;

export const test = base.extend<{
  submitted: unknown[];
  application: ApplicationPage;
  openStatutes: OpenStatutes;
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
  }
});

export { expect } from '@playwright/test';
