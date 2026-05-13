import { test, expect } from '../../fixtures/base.fixture';

/**
 * API Products Tests
 * Mirrors: APITests.Test03_GetAllProductsList,
 *          APITests_Parameterized.Test_GetEndpoints_Parameterized
 */

test.describe('API — Products @api', () => {

  /**
   * TC-03: GET /productsList — verify 200, JSON structure, non-empty products array
   * Mirrors C# Test03_GetAllProductsList
   */
  test('TC-03: GET /productsList returns 200 and valid structure', async ({ apiHelper }) => {
    // Step 1: GET request
    const response = await apiHelper.get('/productsList');

    // Step 2: Assert 200
    await apiHelper.assertStatusCode(response, 200);

    // Step 3: Parse and validate JSON
    const json = await apiHelper.parseJson(response) as { products?: unknown[] };

    expect(json).toHaveProperty('products');
    expect(Array.isArray(json.products)).toBe(true);
    expect((json.products as unknown[]).length).toBeGreaterThan(0);

    // Validate first product structure
    const firstProduct = (json.products as Record<string, unknown>[])[0];
    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('name');
    expect(firstProduct).toHaveProperty('price');
    expect(firstProduct).toHaveProperty('brand');
    expect(firstProduct).toHaveProperty('category');

    console.log(`Validated ${(json.products as unknown[]).length} products`);
    console.log(`Sample: id=${firstProduct['id']}, name=${firstProduct['name']}`);
  });

  /**
   * Parameterized endpoint tests
   * Mirrors C# APITests_Parameterized.Test_GetEndpoints_Parameterized
   */
  const endpoints = [
    { endpoint: '/productsList', label: 'GET Products List' },
    { endpoint: '/brandsList', label: 'GET Brands List' },
  ];

  for (const { endpoint, label } of endpoints) {
    test(`TC-03P: Parameterized — ${label}`, async ({ apiHelper }) => {
      const response = await apiHelper.get(endpoint);
      await apiHelper.assertStatusCode(response, 200);

      const body = await response.text();
      expect(body.length).toBeGreaterThan(0);

      // Validate it's valid JSON
      const json = JSON.parse(body);
      expect(json).toBeTruthy();

      console.log(`${label}: status 200, body length ${body.length}`);
    });
  }

});
