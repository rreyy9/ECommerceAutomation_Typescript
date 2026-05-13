import { test, expect } from '../../fixtures/base.fixture';

const BASE_URL = process.env.BASE_URL || 'https://www.automationexercise.com';

/**
 * UI Product Search Tests
 * Mirrors: UITests.Test02, UITests_Chrome.Test02, UITests_Edge.Test02,
 *          UITests_Parameterized.Test_SearchProduct_Parameterized,
 *          UITests_Parameterized.Test_CrossBrowser_SearchProduct
 *
 * Cross-browser coverage is handled by playwright.config.ts projects.
 */

test.describe('Product Search @ui @search', () => {

  /**
   * TC-02: Search product — single term
   * Mirrors C# Test02_SearchProduct (Chrome + Edge)
   */
  test('TC-02: Search product "Dress"', async ({ page, homePage, productsPage }) => {
    // Step 1: Navigate to homepage
    await page.goto(BASE_URL);

    // Step 2: Click Products
    await homePage.clickProducts();

    // Step 3: Search for product
    await productsPage.searchProduct('Dress');

    // Step 4: Verify "SEARCHED PRODUCTS" title
    await productsPage.assertSearchedProductsTitleVisible();

    // Step 5: Verify at least one product is shown
    await productsPage.assertProductsDisplayed();

    const count = await productsPage.getProductCount();
    console.log(`Found ${count} products matching "Dress"`);
  });

  /**
   * Parameterized product search
   * Mirrors C# UITests_Parameterized.Test_SearchProduct_Parameterized (Dress / Jeans / Shirt)
   */
  const searchTerms = ['Dress', 'Jeans', 'Shirt'];

  for (const productName of searchTerms) {
    test(`TC-02P: Parameterized search — "${productName}"`, async ({ page, homePage, productsPage }) => {
      await page.goto(BASE_URL);
      await homePage.clickProducts();
      await productsPage.searchProduct(productName);
      await productsPage.assertSearchedProductsTitleVisible();
      await productsPage.assertProductsDisplayed();

      const count = await productsPage.getProductCount();
      console.log(`Found ${count} products for "${productName}"`);
      expect(count).toBeGreaterThan(0);
    });
  }

});
