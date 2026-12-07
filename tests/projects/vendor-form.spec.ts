import { expect, test } from './fixtures.ts';

test('starts application', async ({ application }) => {
  await expect(application.storeName).toHaveValue('');
  await expect(application.standsCounter).toHaveText('0 of 3 selected');
});
