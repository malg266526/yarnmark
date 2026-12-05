import { expect, test } from './fixtures.ts';

test('no one picked stands yet', async ({ vendorForm }) => {
  await vendorForm.page.route('**/api/vendors/stands-demand', (route) => {
    route.fulfill({ json: { standDemand: {} } });
  });

  await vendorForm.goto();

  await expect(vendorForm.page.getByRole('button', { name: 'S1, No Interest' })).toBeVisible();
});
