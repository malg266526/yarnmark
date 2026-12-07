import { test as base } from '@playwright/test';
import { ApplicationPage } from './application-page.ts';

export const test = base.extend<{ submitted: unknown[]; application: ApplicationPage }>({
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
  }
});

export { expect } from '@playwright/test';
