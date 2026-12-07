import { expect, test } from './fixtures.ts';

test('checks selected options', async ({ application }) => {
  test.skip(!!process.env.CI, 'different operation systems');

  await application.selectStand('S2');
  await application.selectStand('S3');

  await expect(application.page.getByRole('complementary', { name: 'Your options' })).toHaveScreenshot('options.png');
});
