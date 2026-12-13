import { expect, test } from 'vitest';
import { isSupportedLogoMimeType } from '../workshopFormLogoUtils.ts';
import { WORKSHOP_FORM_LOGO_ACCEPTED_MIME_TYPES } from '../workshopFormConstants.ts';

test('isSupportedLogoMimeType accepts every mime type offered by the file picker', () => {
  for (const mimeType of WORKSHOP_FORM_LOGO_ACCEPTED_MIME_TYPES) {
    expect(isSupportedLogoMimeType(mimeType, WORKSHOP_FORM_LOGO_ACCEPTED_MIME_TYPES)).toBe(true);
  }
});

test('isSupportedLogoMimeType rejects an image format the stored payload schema would refuse', () => {
  expect(isSupportedLogoMimeType('image/bmp', WORKSHOP_FORM_LOGO_ACCEPTED_MIME_TYPES)).toBe(false);
  expect(isSupportedLogoMimeType('image/svg+xml', WORKSHOP_FORM_LOGO_ACCEPTED_MIME_TYPES)).toBe(false);
});

test('isSupportedLogoMimeType rejects a file the browser could not type', () => {
  expect(isSupportedLogoMimeType('', WORKSHOP_FORM_LOGO_ACCEPTED_MIME_TYPES)).toBe(false);
});
