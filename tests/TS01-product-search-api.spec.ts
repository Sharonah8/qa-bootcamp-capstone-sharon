
import { test, expect } from '@playwright/test';

test('TS01: API full product name search returns matching products', async ({ request }) => {
  const response = await request.get(
    'https://api.practicesoftwaretesting.com/products/search',
    {
      params: {
        q: 'Thor Hammer',
      },
    },
  );

  // Verify the HTTP response.
  expect(response.status()).toBe(200);

  const body = await response.json();

  // Verify the response structure and matching results.
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);

  for (const product of body.data) {
    expect(typeof product.name).toBe('string');
    expect(product.name.toLowerCase()).toContain('thor hammer');
  }
});
