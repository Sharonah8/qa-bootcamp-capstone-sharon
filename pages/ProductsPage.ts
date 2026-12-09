
import { expect, type Locator, type Page } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly hammerCategory: Locator;
  readonly productCards: Locator;

  constructor(page: Page) {
    this.page = page;

    this.searchInput = page.getByPlaceholder('Search');

    this.searchButton = page.getByRole('button', {
      name: 'Search',
    });

    this.hammerCategory = page.getByRole('checkbox', {
      name: 'Hammer',
    });

    this.productCards = page.getByRole('link').filter({
      has: page.getByRole('heading'),
    });
  }

  async open() {
    await this.page.goto('/');
  }

  async searchFor(term: string) {
    const searchResponsePromise = this.page.waitForResponse(
      response => response.url().includes('/products/search')
    );

    await this.searchInput.fill(term);
    await this.searchButton.click();

    const searchResponse = await searchResponsePromise;

    expect(searchResponse.ok()).toBeTruthy();

    await expect(
      this.productCards.filter({ hasText: term }).first()
    ).toBeVisible();
  }

  async selectHammerCategory() {
    await this.hammerCategory.check();
  }

  async getProductCards() {
    return this.productCards.allTextContents();
  }
}
