import { expect, test } from 'vitest';
import {
  getActivePairingStandId,
  getPreferredStandGroups,
  getSelectedStandIds,
  groupAssignedStands,
  hasStandPair,
  isEmailValid,
  isPhoneValid,
  removeSecondStand,
  toggleStandOption
} from '../../../../domain/vendorApplications/vendorFormUtils.ts';
import { INITIAL_VENDOR_FORM_STATE } from '../../../../domain/vendorApplications/vendorFormTypes.ts';
import { createEmptyVendorFormDraft, parseStoredVendorFormDraft } from '../vendorFormStorage.ts';
import { collectVendorFormValidationErrors } from '../../../../domain/vendorApplications/vendorFormSchema.ts';

const createValidVendorFormState = () => ({
  ...INITIAL_VENDOR_FORM_STATE,
  storeName: 'Shop name',
  attendedBefore: true,
  mainCategory: 'yarns' as const,
  mainCategoryOther: '',
  preferredStandGroups: [],
  interestedIfUnavailable: true,
  sponsorshipInterest: null,
  phoneNumber: '+48 123 456 789',
  email: 'vendor@example.com',
  invoiceDetails: 'Invoice details',
  logoFileName: 'logo.png',
  businessDescription: 'Short business description',
  acceptedStatute: true
});

test('isEmailValid accepts a valid email', () => {
  expect(isEmailValid('vendor@example.com')).toBe(true);
});

test('isEmailValid rejects an invalid email', () => {
  expect(isEmailValid('vendor.example.com')).toBe(false);
});

test('isPhoneValid accepts a formatted phone number', () => {
  expect(isPhoneValid('+48 123 456 789')).toBe(true);
});

test('isPhoneValid rejects a too short phone number', () => {
  expect(isPhoneValid('12345')).toBe(false);
});

test('parseStoredVendorFormDraft returns null for invalid payload', () => {
  expect(parseStoredVendorFormDraft(null)).toBe(null);
  expect(parseStoredVendorFormDraft('not-json')).toBe(null);
  expect(parseStoredVendorFormDraft(JSON.stringify({ foo: 'bar' }))).toBe(null);
});

test('parseStoredVendorFormDraft restores a valid payload', () => {
  const draft = {
    formData: {
      ...createValidVendorFormState(),
      preferredStandGroups: [['stand-1', 'stand-2'], ['stand-3']],
      interestedIfUnavailable: false,
      sponsorshipInterest: true
    },
    isComplete: true
  };

  expect(parseStoredVendorFormDraft(JSON.stringify(draft))).toEqual(draft);
});

test('parseStoredVendorFormDraft normalizes stored hall ids to readable stand ids', () => {
  const draft = {
    formData: {
      ...createValidVendorFormState(),
      preferredStandGroups: [['mgl60s92-lscpjj7', 'mgl65qbi-2kfiih9']]
    },
    isComplete: false
  };

  expect(parseStoredVendorFormDraft(JSON.stringify(draft))).toEqual({
    formData: {
      ...draft.formData,
      preferredStandGroups: [['P2', 'P3']]
    },
    isComplete: false
  });
});

test('parseStoredVendorFormDraft restores a draft with the old flat stand list without its stands', () => {
  const draft = {
    formData: {
      preferredStands: ['S1', 'S2'],
      storeName: 'Shop name',
      attendedBefore: true,
      mainCategory: 'yarns' as const,
      mainCategoryOther: '',
      interestedIfUnavailable: false,
      sponsorshipInterest: true,
      phoneNumber: '+48 123 456 789',
      email: 'vendor@example.com',
      invoiceDetails: 'Invoice details',
      logoFileName: 'logo.png',
      businessDescription: 'Short business description',
      acceptedStatute: true
    },
    isComplete: true
  };

  const restoredDraft = parseStoredVendorFormDraft(JSON.stringify(draft));

  expect(restoredDraft?.formData.preferredStandGroups).toEqual([]);
  expect(restoredDraft?.formData.storeName).toBe('Shop name');
});

test('parseStoredVendorFormDraft restores legacy payload without sponsorship interest as null', () => {
  const legacyDraft = {
    formData: {
      ...createValidVendorFormState(),
      preferredStandGroups: [['P1']],
      sponsorshipInterest: undefined
    },
    isComplete: false
  };

  const legacyFormData = { ...legacyDraft.formData };

  delete legacyFormData.sponsorshipInterest;

  expect(parseStoredVendorFormDraft(JSON.stringify({ formData: legacyFormData, isComplete: false }))).toEqual({
    formData: {
      ...legacyFormData,
      sponsorshipInterest: null
    },
    isComplete: false
  });
});

test('createEmptyVendorFormDraft returns empty initial state', () => {
  expect(createEmptyVendorFormDraft()).toEqual({
    formData: INITIAL_VENDOR_FORM_STATE,
    isComplete: false
  });
});

test('collectVendorFormValidationErrors returns multiple missing-section errors at once', () => {
  expect(collectVendorFormValidationErrors(INITIAL_VENDOR_FORM_STATE)).toEqual({
    storeName: 'vendorsFormPage.validation.storeNameRequired',
    attendedBefore: 'vendorsFormPage.validation.attendedBeforeRequired',
    mainCategory: 'vendorsFormPage.validation.mainCategoryRequired',
    preferredStandGroups: 'vendorsFormPage.validation.preferredStandsRequired',
    interestedIfUnavailable: 'vendorsFormPage.validation.interestedIfUnavailableRequired',
    phoneNumber: 'vendorsFormPage.validation.phoneRequired',
    email: 'vendorsFormPage.validation.emailRequired',
    invoiceDetails: 'vendorsFormPage.validation.invoiceDetailsRequired',
    logoFileName: 'vendorsFormPage.validation.logoRequired',
    businessDescription: 'vendorsFormPage.validation.businessDescriptionRequired',
    acceptedStatute: 'vendorsFormPage.validation.statuteRequired'
  });
});

test('getPreferredStandGroups keeps single stands as one-element preferences', () => {
  expect(getPreferredStandGroups(['S1', 'S2', 'S3'], false)).toEqual([['S1'], ['S2'], ['S3']]);
});

test('getPreferredStandGroups pairs stands in selection order', () => {
  expect(getPreferredStandGroups(['S1', 'S2', 'M4', 'M5'], true)).toEqual([
    ['S1', 'S2'],
    ['M4', 'M5']
  ]);
});

test('getPreferredStandGroups leaves a half-finished pair as its own group', () => {
  expect(getPreferredStandGroups(['S1', 'S2', 'M4'], true)).toEqual([['S1', 'S2'], ['M4']]);
});

test('parseStoredVendorFormDraft drops the fields of the removed two-stands checkbox from an old draft', () => {
  const legacyFormData = {
    ...createValidVendorFormState(),
    preferredStandGroups: [['S1']],
    wantsTwoStands: true,
    pairAnchorStandId: 'S2'
  };

  const draft = parseStoredVendorFormDraft(JSON.stringify({ formData: legacyFormData, isComplete: false }));

  expect(draft?.formData.preferredStandGroups).toEqual([['S1']]);
  expect(draft && 'wantsTwoStands' in draft.formData).toBe(false);
  expect(draft && 'pairAnchorStandId' in draft.formData).toBe(false);
});

test('collectVendorFormValidationErrors accepts a mix of pairs and single stands', () => {
  const errors = collectVendorFormValidationErrors({
    ...createValidVendorFormState(),
    preferredStandGroups: [['S1', 'S2'], ['P1'], ['S6']]
  });

  expect(errors.preferredStandGroups).toBe(undefined);
});

test('collectVendorFormValidationErrors requires the category name when "other" is chosen', () => {
  const errors = collectVendorFormValidationErrors({
    ...createValidVendorFormState(),
    mainCategory: 'other',
    mainCategoryOther: ''
  });

  expect(errors.mainCategoryOther).toBe('vendorsFormPage.validation.mainCategoryOtherRequired');
});

test('collectVendorFormValidationErrors treats a category name with only spaces as missing', () => {
  const errors = collectVendorFormValidationErrors({
    ...createValidVendorFormState(),
    mainCategory: 'other',
    mainCategoryOther: '   '
  });

  expect(errors.mainCategoryOther).toBe('vendorsFormPage.validation.mainCategoryOtherRequired');
});

test('collectVendorFormValidationErrors accepts "other" with a category name', () => {
  const errors = collectVendorFormValidationErrors({
    ...createValidVendorFormState(),
    mainCategory: 'other',
    mainCategoryOther: 'Handmade crochet hooks'
  });

  expect(errors.mainCategoryOther).toBe(undefined);
});

const pickStands = (standIds: string[]) =>
  standIds.reduce<string[][]>((standGroups, standId) => toggleStandOption(standGroups, standId, null), []);

test('toggleStandOption adds every clicked stand as its own option in click order', () => {
  expect(pickStands(['S1', 'P1', 'S6'])).toEqual([['S1'], ['P1'], ['S6']]);
});

test('toggleStandOption pairs the clicked stand with the option waiting for a second stand', () => {
  expect(toggleStandOption([['S1'], ['P1'], ['S6']], 'S2', 'S1')).toEqual([['S1', 'S2'], ['P1'], ['S6']]);
});

test('toggleStandOption adds a second stand even when all options are taken', () => {
  expect(toggleStandOption([['S1'], ['P1'], ['S6']], 'S7', 'S6')).toEqual([['S1'], ['P1'], ['S6', 'S7']]);
});

test('toggleStandOption ignores a pairing stand that is no longer a single option', () => {
  expect(toggleStandOption([['S1', 'S2']], 'P1', 'S1')).toEqual([['S1', 'S2'], ['P1']]);
  expect(toggleStandOption([['P1']], 'S6', 'S1')).toEqual([['P1'], ['S6']]);
});

test('toggleStandOption removes the whole option when one of its stands is clicked again', () => {
  expect(toggleStandOption([['S1', 'S2'], ['P1']], 'S2', null)).toEqual([['P1']]);
});

test('toggleStandOption refuses a fourth option but still allows removal', () => {
  const standGroups = [['S1', 'S2'], ['P1'], ['S6']];

  expect(toggleStandOption(standGroups, 'M1', null)).toBe(standGroups);
  expect(toggleStandOption(standGroups, 'P1', null)).toEqual([['S1', 'S2'], ['S6']]);
});

test('removeSecondStand turns a pair back into a single stand option', () => {
  expect(removeSecondStand([['S1', 'S2'], ['P1']], 0)).toEqual([['S1'], ['P1']]);
});

test('getActivePairingStandId only accepts a stand that is still a single option', () => {
  expect(getActivePairingStandId([['S1'], ['P1']], 'P1')).toBe('P1');
  expect(getActivePairingStandId([['S1', 'S2']], 'S1')).toBe(null);
  expect(getActivePairingStandId([['S1']], 'M1')).toBe(null);
  expect(getActivePairingStandId([['S1']], null)).toBe(null);
});

test('getSelectedStandIds lists the stands of every option', () => {
  expect(getSelectedStandIds([['S1', 'S2'], ['P1']])).toEqual(['S1', 'S2', 'P1']);
});

test('hasStandPair reports whether any option is a pair', () => {
  expect(hasStandPair([['P1'], ['S1', 'S2']])).toBe(true);
  expect(hasStandPair([['P1'], ['S6']])).toBe(false);
});

test('groupAssignedStands keeps an assigned preferred pair together and every other stand on its own', () => {
  expect(groupAssignedStands(['S1', 'P1', 'S2'], [['S1', 'S2'], ['P1']])).toEqual([['S1', 'S2'], ['P1']]);
  expect(groupAssignedStands(['S1', 'M3'], [['S1', 'S2']])).toEqual([['S1'], ['M3']]);
  expect(groupAssignedStands([], [['S1', 'S2']])).toEqual([]);
});
