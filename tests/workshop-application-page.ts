import { Locator, Page } from '@playwright/test';
import { LOGO } from './application-page.ts';

export class WorkshopApplicationPage {
  readonly tutorName: Locator;
  readonly workshopTitle: Locator;
  readonly minParticipants: Locator;
  readonly maxParticipants: Locator;
  readonly successDialog: Locator;
  readonly submitButton: Locator;

  constructor(readonly page: Page) {
    this.tutorName = page.getByLabel('Tutor full name');
    this.workshopTitle = page.getByLabel('Workshop title');
    this.minParticipants = page.getByLabel('Minimum number of participants');
    this.maxParticipants = page.getByLabel('Maximum number of participants');

    this.successDialog = page.getByRole('dialog');

    this.submitButton = page.getByRole('button', {
      name: 'Submit application'
    });
  }

  async goto() {
    await this.page.goto('/workshops/apply');
  }

  async submit() {
    await this.submitButton.click();
  }

  answer(question: string, answer: string) {
    return this.page.getByRole('group').filter({ hasText: question }).getByRole('radio', { name: answer });
  }

  async fillRequired() {
    await this.tutorName.fill('Anna Kowalska');
    await this.workshopTitle.fill('Szydełko od podstaw');

    await this.page.getByLabel('Phone number').fill('+48 600 100 200');
    await this.page.getByLabel('Email address').fill('anna@example.com');

    await this.minParticipants.fill('4');
    await this.maxParticipants.fill('10');
    await this.answer('Participants experience level', 'Beginner').check();

    await this.page.getByLabel('Workshop description').fill('Nauka podstawowych ściegów szydełkowych.');
    await this.page.getByLabel('Tutor description').fill('Szydełkuję od dziesięciu lat.');

    await this.page.getByLabel('Duration').fill('3h');
    await this.page.getByLabel('What should the participant bring?').fill('Szydełko 4 mm i włóczkę.');

    await this.page.getByLabel('Gross price per participant (PLN)').fill('120');
    await this.answer('Contract type', 'VAT invoice / business activity').check();

    await this.page.getByRole('button', { name: /^Choose a file/ }).setInputFiles(LOGO);
  }
}
