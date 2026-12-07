import { expect, test } from './fixtures.ts';

test('checks stands sizes on legend', async ({ vendorForm }) => {
  test.skip(!!process.env.CI, 'fedora vs ubuntu differences');

  const legend = vendorForm.page.getByRole('complementary', { name: 'Stand types' });

  await expect(legend).toHaveScreenshot('legend.png');
});
