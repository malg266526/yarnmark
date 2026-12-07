import { expect, test } from '@jest/globals';
import { resolveInitialLanguage } from '../languageUtils.ts';

test('resolveInitialLanguage returns the saved pl even when the browser is en-US', () => {
  expect(resolveInitialLanguage('pl', 'en-US')).toBe('pl');
});

test('resolveInitialLanguage returns the saved en even when the browser is pl-PL', () => {
  expect(resolveInitialLanguage('en', 'pl-PL')).toBe('en');
});

test('resolveInitialLanguage returns pl for a pl-PL browser when nothing is saved', () => {
  expect(resolveInitialLanguage(null, 'pl-PL')).toBe('pl');
});

test('resolveInitialLanguage returns pl for a bare pl browser when nothing is saved', () => {
  expect(resolveInitialLanguage(null, 'pl')).toBe('pl');
});

test('resolveInitialLanguage returns en for an en-US browser when nothing is saved', () => {
  expect(resolveInitialLanguage(null, 'en-US')).toBe('en');
});

test('resolveInitialLanguage returns en for an unsupported browser language', () => {
  expect(resolveInitialLanguage(null, 'de-DE')).toBe('en');
});

test('resolveInitialLanguage ignores an unsupported saved language and uses the browser language', () => {
  expect(resolveInitialLanguage('de', 'pl-PL')).toBe('pl');
});

test('resolveInitialLanguage ignores an empty saved language and uses the browser language', () => {
  expect(resolveInitialLanguage('', 'pl-PL')).toBe('pl');
});
