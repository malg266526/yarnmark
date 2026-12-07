import { Locator, Page } from '@playwright/test';

const LOGO = {
  name: 'logo.png',
  mimeType: 'image/png',
  buffer: Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQV' + 'R42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
    'base64'
  )
};

export class ApplicationPage {
  readonly storeName: Locator;
  readonly standsCounter: Locator;
  readonly successDialog: Locator;
  readonly submitButton: Locator;

  constructor(readonly page: Page) {
    this.storeName = page.getByLabel('Store name');
    this.standsCounter = page.getByText('of 3 selected');

    this.successDialog = page.getByRole('dialog');
    // this.successDialog = page.getByRole('group', { name: 'Your application has been submitted. Thank you!' });

    this.submitButton = page.getByRole('button', {
      name: 'Submit application'
    });
  }

  async goto() {
    await this.page.goto('/vendor/apply');
  }

  async submit() {
    await this.submitButton.click();
  }

  async selectStand(id: string) {
    await this.stand(id).click();
  }

  answer(question: string, answer: string) {
    //  .getByRole('radio', { name: answer })
    return this.page.getByRole('group').filter({ hasText: question }).getByText(answer);
  }

  stand(id: string) {
    return this.page.getByRole('button', { name: new RegExp(`^Stand ${id}\\b`) });
  }

  async fillRequired() {
    await this.storeName.fill('Wełniane Skarby');

    await this.answer('previous Yarnmark editions', 'No, this is my first time').check();

    await this.answer('MAIN category', 'Yarns').check();
    await this.selectStand('S2');
    await this.answer('still interested', 'Yes').check();

    await this.page.getByLabel('Phone number').fill('+48 600 100 200');
    await this.page.getByLabel('Email address').fill('sklep@example.com');

    await this.page.getByLabel('Invoice details').fill('Wełniane Skarby, ul. Długa 1');
    await this.page.getByRole('button', { name: /^Logo/ }).setInputFiles(LOGO);

    await this.page.getByLabel('Business description').fill('Ręcznie farbowane włóczki.');

    await this.page
      .getByRole('checkbox', {
        name: 'I accept the vendor stand terms and conditions'
      })
      .check();
  }
}
