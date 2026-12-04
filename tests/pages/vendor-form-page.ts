import type { Locator, Page } from '@playwright/test';

export class VendorFormPage {
  readonly storeName: Locator;
  readonly terms: Locator;

  constructor(readonly page: Page) {
    this.storeName = page.getByLabel('Store name');
    this.terms = page.getByRole('checkbox', {
      name: 'I accept the vendor stand terms and conditions'
    });
  }

  async goto() {
    await this.page.goto('http://localhost:8090/vendor/apply');
  }

  answer(question: string, answer: string) {
    return this.page.getByRole('group').filter({ hasText: question }).getByRole('radio', { name: answer });
  }

  async choose(question: string, answer: string) {
    await this.answer(question, answer).check();
  }
}
