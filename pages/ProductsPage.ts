import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object Model for the Products Page
 */
export class ProductsPage {
  readonly page: Page;

  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchedProductsTitle: Locator;
  readonly productItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsTitle = page.locator("h2:has-text('Searched Products')");
    this.productItems = page.locator('.productinfo');
  }

  /** Type a product name in the search box and submit */
  async searchProduct(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  /** Assert the "SEARCHED PRODUCTS" heading is visible */
  async assertSearchedProductsTitleVisible(): Promise<void> {
    await expect(this.searchedProductsTitle).toBeVisible();
  }

  /** Assert at least one product card is displayed */
  async assertProductsDisplayed(): Promise<void> {
    await expect(this.productItems.first()).toBeVisible();
  }

  /** Return the count of visible product cards */
  async getProductCount(): Promise<number> {
    return this.productItems.count();
  }
}
