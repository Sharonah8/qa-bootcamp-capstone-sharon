
import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductsPage';

test('TS01: searching by full product name returns the matching product', async ({ page }) => {
  const productPage = new ProductPage(page);

  await productPage.open();
  await productPage.searchFor('Thor Hammer');

  await expect(
    page.getByRole('heading', {
      name: 'Thor Hammer',
      exact: true,
    }),
  ).toBeVisible();

  const productCards = await productPage.getProductCards();

  expect(productCards.length).toBeGreaterThan(0);

  for (const product of productCards) {
    expect(product.toLowerCase()).toContain('thor hammer');
  }
});
