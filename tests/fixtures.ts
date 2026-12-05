import { test as base } from '@playwright/test';
import { VendorFormPage } from './pages/vendor-form-page.ts';

export const test = base.extend<{
  vendorForm: VendorFormPage;
}>({
  vendorForm: async ({ page }, provide) => {
    const vendorForm = new VendorFormPage(page);
    await vendorForm.goto();
    await provide(vendorForm);
  }
});

export { expect } from '@playwright/test';
