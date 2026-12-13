import { expect, test } from 'vitest';
import { collectWorkshopFormValidationErrors, parseWorkshopFormNumberValue } from '../workshopFormSchema.ts';
import { INITIAL_WORKSHOP_FORM_STATE } from '../workshopFormTypes.ts';
import {
  WORKSHOP_FORM_DESCRIPTION_MAX_LENGTH,
  WORKSHOP_FORM_HOST_DESCRIPTION_MAX_LENGTH
} from '../workshopFormConstants.ts';
import type { WorkshopFormState } from '../workshopFormTypes.ts';

const createValidWorkshopFormValues = (overrides: Partial<WorkshopFormState> = {}): WorkshopFormState => ({
  ...INITIAL_WORKSHOP_FORM_STATE,
  tutorName: 'Anna Kowalska',
  workshopTitle: 'Crochet basics',
  description: 'A short workshop description.',
  hostDescription: 'A short tutor description.',
  minParticipants: 4,
  maxParticipants: 10,
  experienceLevel: 'beginner',
  duration: '3h',
  participantsShouldBring: 'Own crochet hook.',
  roomRequirements: 'Tables and power access.',
  grossPricePerParticipant: 50,
  contractType: 'invoice',
  logoFileName: 'logo.png',
  logoDataUrl: 'data:image/png;base64,AAAA',
  logoMimeType: 'image/png',
  phoneNumber: '+48 123 456 789',
  email: 'tutor@example.com',
  ...overrides
});

test('collectWorkshopFormValidationErrors returns multiple missing-field errors at once', () => {
  expect(collectWorkshopFormValidationErrors(INITIAL_WORKSHOP_FORM_STATE)).toEqual({
    tutorName: 'workshopsFormPage.validation.tutorNameRequired',
    workshopTitle: 'workshopsFormPage.validation.workshopTitleRequired',
    description: 'workshopsFormPage.validation.descriptionRequired',
    hostDescription: 'workshopsFormPage.validation.hostDescriptionRequired',
    minParticipants: 'workshopsFormPage.validation.minParticipantsRequired',
    maxParticipants: 'workshopsFormPage.validation.maxParticipantsRequired',
    experienceLevel: 'workshopsFormPage.validation.experienceLevelRequired',
    duration: 'workshopsFormPage.validation.durationRequired',
    participantsShouldBring: 'workshopsFormPage.validation.participantsShouldBringRequired',
    grossPricePerParticipant: 'workshopsFormPage.validation.grossPricePerParticipantRequired',
    contractType: 'workshopsFormPage.validation.contractTypeRequired',
    logoFileName: 'workshopsFormPage.validation.logoRequired',
    phoneNumber: 'workshopsFormPage.validation.phoneRequired',
    email: 'workshopsFormPage.validation.emailRequired'
  });
});

test('collectWorkshopFormValidationErrors accepts a fully filled-in form', () => {
  expect(collectWorkshopFormValidationErrors(createValidWorkshopFormValues())).toEqual({});
});

test('collectWorkshopFormValidationErrors rejects an invalid phone and email', () => {
  const errors = collectWorkshopFormValidationErrors(
    createValidWorkshopFormValues({ phoneNumber: '123', email: 'not-an-email' })
  );

  expect(errors.phoneNumber).toBe('workshopsFormPage.validation.phoneInvalid');
  expect(errors.email).toBe('workshopsFormPage.validation.emailInvalid');
});

test('collectWorkshopFormValidationErrors rejects a description over the max length', () => {
  const errors = collectWorkshopFormValidationErrors(
    createValidWorkshopFormValues({ description: 'a'.repeat(WORKSHOP_FORM_DESCRIPTION_MAX_LENGTH + 1) })
  );

  expect(errors.description).toBe('workshopsFormPage.validation.descriptionTooLong');
});

test('collectWorkshopFormValidationErrors requires a host description and ignores whitespace-only input', () => {
  const errors = collectWorkshopFormValidationErrors(createValidWorkshopFormValues({ hostDescription: '   ' }));

  expect(errors.hostDescription).toBe('workshopsFormPage.validation.hostDescriptionRequired');
});

test('collectWorkshopFormValidationErrors accepts a host description of exactly the max length', () => {
  const errors = collectWorkshopFormValidationErrors(
    createValidWorkshopFormValues({ hostDescription: 'a'.repeat(WORKSHOP_FORM_HOST_DESCRIPTION_MAX_LENGTH) })
  );

  expect(errors.hostDescription).toBe(undefined);
});

test('collectWorkshopFormValidationErrors rejects a host description over the max length', () => {
  const errors = collectWorkshopFormValidationErrors(
    createValidWorkshopFormValues({ hostDescription: 'a'.repeat(WORKSHOP_FORM_HOST_DESCRIPTION_MAX_LENGTH + 1) })
  );

  expect(errors.hostDescription).toBe('workshopsFormPage.validation.hostDescriptionTooLong');
});

test('WORKSHOP_FORM_HOST_DESCRIPTION_MAX_LENGTH matches the backend limit', () => {
  expect(WORKSHOP_FORM_HOST_DESCRIPTION_MAX_LENGTH).toBe(1200);
});

test('collectWorkshopFormValidationErrors treats the suggested max price as optional', () => {
  const errors = collectWorkshopFormValidationErrors(createValidWorkshopFormValues({ suggestedMaxPrice: null }));

  expect(errors.suggestedMaxPrice).toBe(undefined);
});

test('collectWorkshopFormValidationErrors accepts a positive suggested max price', () => {
  const errors = collectWorkshopFormValidationErrors(createValidWorkshopFormValues({ suggestedMaxPrice: 79.99 }));

  expect(errors.suggestedMaxPrice).toBe(undefined);
});

test('collectWorkshopFormValidationErrors rejects a zero suggested max price', () => {
  const errors = collectWorkshopFormValidationErrors(createValidWorkshopFormValues({ suggestedMaxPrice: 0 }));

  expect(errors.suggestedMaxPrice).toBe('workshopsFormPage.validation.suggestedMaxPriceInvalid');
});

test('collectWorkshopFormValidationErrors rejects a negative suggested max price', () => {
  const errors = collectWorkshopFormValidationErrors(createValidWorkshopFormValues({ suggestedMaxPrice: -5 }));

  expect(errors.suggestedMaxPrice).toBe('workshopsFormPage.validation.suggestedMaxPriceInvalid');
});

test('collectWorkshopFormValidationErrors rejects a maximum lower than the minimum participants', () => {
  const errors = collectWorkshopFormValidationErrors(
    createValidWorkshopFormValues({ minParticipants: 10, maxParticipants: 5 })
  );

  expect(errors.maxParticipants).toBe('workshopsFormPage.validation.maxParticipantsTooSmall');
});

test('collectWorkshopFormValidationErrors requires the contract type details when "other" is selected', () => {
  const errors = collectWorkshopFormValidationErrors(
    createValidWorkshopFormValues({ contractType: 'other', contractTypeOther: '' })
  );

  expect(errors.contractTypeOther).toBe('workshopsFormPage.validation.contractTypeOtherRequired');
});

test('collectWorkshopFormValidationErrors accepts numeric fields submitted as numeric strings', () => {
  const errors = collectWorkshopFormValidationErrors(
    createValidWorkshopFormValues({
      minParticipants: '4' as unknown as number,
      maxParticipants: '10' as unknown as number,
      grossPricePerParticipant: '50' as unknown as number
    })
  );

  expect(errors).toEqual({});
});

test('collectWorkshopFormValidationErrors treats an empty numeric string as missing', () => {
  const errors = collectWorkshopFormValidationErrors(
    createValidWorkshopFormValues({ minParticipants: '' as unknown as number })
  );

  expect(errors.minParticipants).toBe('workshopsFormPage.validation.minParticipantsRequired');
});

test('collectWorkshopFormValidationErrors accepts empty room requirements and required equipment', () => {
  const errors = collectWorkshopFormValidationErrors(
    createValidWorkshopFormValues({ roomRequirements: '', requiredEquipment: '' })
  );

  expect(errors).toEqual({});
});

test('parseWorkshopFormNumberValue turns an empty input into null', () => {
  expect(parseWorkshopFormNumberValue('')).toBe(null);
});

test('parseWorkshopFormNumberValue turns an input with only spaces into null', () => {
  expect(parseWorkshopFormNumberValue('   ')).toBe(null);
});

test('parseWorkshopFormNumberValue turns a whole number input into a number', () => {
  expect(parseWorkshopFormNumberValue('4')).toBe(4);
});

test('parseWorkshopFormNumberValue turns a decimal input into a number', () => {
  expect(parseWorkshopFormNumberValue('79.99')).toBe(79.99);
});

test('parseWorkshopFormNumberValue turns a non-numeric input into null', () => {
  expect(parseWorkshopFormNumberValue('abc')).toBe(null);
});

test('parseWorkshopFormNumberValue keeps a number set by the form', () => {
  expect(parseWorkshopFormNumberValue(4)).toBe(4);
});

test('parseWorkshopFormNumberValue keeps null set by the form', () => {
  expect(parseWorkshopFormNumberValue(null)).toBe(null);
});

test('parseWorkshopFormNumberValue turns NaN into null', () => {
  expect(parseWorkshopFormNumberValue(Number.NaN)).toBe(null);
});
