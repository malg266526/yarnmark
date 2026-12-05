import { expect, test } from '@playwright/test';

test('GET https://yarnmark-api.com/api/nieistnieje ', async ({ request }) => {
  const response = await request.get('https://yarnmark-api.com/api/nieistnieje');

  expect(response.status()).toBe(404);
});
