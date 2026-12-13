import { expect, test } from './fixtures.ts';

test('form starts empty', async ({ workshopApplication }) => {
  await expect(workshopApplication.tutorName).toHaveValue('');
  await expect(workshopApplication.workshopTitle).toHaveValue('');
});

test('shows errors for an empty form', async ({ workshopApplication, workshopSubmitted }) => {
  await workshopApplication.submit();

  await expect(workshopApplication.page.getByText('Enter the tutor full name.')).toBeVisible();
  await expect(workshopApplication.page.getByText('Enter the workshop title.')).toBeVisible();
  await expect(workshopApplication.page.getByText('Select the contract type.')).toBeVisible();
  await expect(workshopApplication.page.getByText("Add the tutor's logo or photo.")).toBeVisible();
  await expect(workshopApplication.successDialog).not.toBeVisible();

  expect(workshopSubmitted).toHaveLength(0);
});

test('shows an error when the maximum number of participants is lower than the minimum', async ({
  workshopApplication,
  workshopSubmitted
}) => {
  await workshopApplication.fillRequired();
  await workshopApplication.minParticipants.fill('8');
  await workshopApplication.maxParticipants.fill('5');

  await workshopApplication.submit();

  await expect(
    workshopApplication.page.getByText('The maximum number of participants cannot be lower than the minimum.')
  ).toBeVisible();

  expect(workshopSubmitted).toHaveLength(0);
});

test('submits the application', async ({ workshopApplication, workshopSubmitted }) => {
  expect(workshopSubmitted).toHaveLength(0);

  await workshopApplication.fillRequired();

  await workshopApplication.submit();

  await expect(workshopApplication.successDialog).toBeVisible();
  await expect(workshopApplication.successDialog).toContainText('Szydełko od podstaw');

  expect(workshopSubmitted).toHaveLength(1);
  expect(workshopSubmitted[0]).toMatchObject({
    tutorName: 'Anna Kowalska',
    workshopTitle: 'Szydełko od podstaw',
    minParticipants: 4,
    maxParticipants: 10,
    experienceLevel: 'beginner',
    grossPricePerParticipant: 120,
    contractType: 'invoice'
  });
});

test('shows an error when the API fails', async ({ workshopApplication, workshopSubmitted }) => {
  await workshopApplication.page.route('**/api/workshops', (route) => {
    route.fulfill({ status: 500 });
  });

  expect(workshopSubmitted).toHaveLength(0);

  await workshopApplication.fillRequired();
  await workshopApplication.submit();

  await expect(
    workshopApplication.page.getByText('The application could not be saved. Please try again.')
  ).toBeVisible();
  expect(workshopSubmitted).toHaveLength(0);
});
