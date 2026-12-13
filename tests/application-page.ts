import { Locator, Page } from '@playwright/test';

export const LOGO = {
  name: 'logo.png',
  mimeType: 'image/png',
  buffer: Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQV' + 'R42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
    'base64'
  )
};

export class ApplicationPage {
  readonly storeName: Locator;
  readonly otherCategory: Locator;
  readonly phoneNumber: Locator;
  readonly email: Locator;
  readonly standsCounter: Locator;
  readonly standOptions: Locator;
  readonly successDialog: Locator;
  readonly submitButton: Locator;

  constructor(readonly page: Page) {
    this.storeName = page.getByLabel('Store name');
    this.otherCategory = page.getByLabel('What category is it?');
    this.phoneNumber = page.getByLabel('Phone number');
    this.email = page.getByLabel('Email address');
    this.standsCounter = page.getByText('of 3 selected');
    this.standOptions = page.getByRole('complementary', { name: 'Your options' });

    this.successDialog = page.getByRole('dialog');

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

  async addNeighbouringStand() {
    await this.standOptions.getByRole('checkbox', { name: 'Add a second, neighbouring stand' }).check();
  }

  answer(question: string, answer: string) {
    return this.page.getByRole('group').filter({ hasText: question }).getByRole('radio', { name: answer });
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

    await this.phoneNumber.fill('+48 600 100 200');
    await this.email.fill('sklep@example.com');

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
