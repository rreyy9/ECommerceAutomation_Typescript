import { test, expect } from '../../fixtures/base.fixture';

const BASE_URL = process.env.BASE_URL || 'https://www.automationexercise.com';
const TEST_EMAIL = process.env.TEST_EMAIL || 'kresuser@example.com';
const TEST_PASSWORD = process.env.TEST_PASSWORD || 'Test@123';
const TEST_USERNAME = process.env.TEST_USERNAME || 'Kres User';

/**
 * UI Login Tests
 * Mirrors: UITests.Test01, UITests_Chrome.Test01, UITests_Edge.Test01,
 *          UITests_Parameterized.Test_Login_Parameterized
 *
 * Cross-browser coverage is handled by playwright.config.ts projects (chromium / firefox / webkit / edge).
 */

test.describe('Login @ui @login', () => {

  /**
   * TC-01: Login with valid credentials
   * Mirrors C# Test01_LoginWithValidCredentials (Chrome + Edge)
   */
  test('TC-01: Login with valid credentials', async ({ page, homePage, loginPage }) => {
    // Step 1: Navigate to homepage
    await page.goto(BASE_URL);

    // Step 2: Click Signup / Login
    await homePage.clickSignupLogin();

    // Step 3: Enter credentials
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);

    // Step 3.5: Assert no error message
    await loginPage.assertNoLoginError();

    // Step 4: Verify "Logged in as <username>"
    await homePage.verifyLoggedInAs(TEST_USERNAME);
  });

  /**
   * Parameterized login test
   * Mirrors C# UITests_Parameterized.Test_Login_Parameterized
   * Add more rows to the dataset array to test multiple users.
   */
  const loginDataset = [
    {
      email: TEST_EMAIL,
      password: TEST_PASSWORD,
      expectedUsername: TEST_USERNAME,
      label: 'kresuser@example.com',
    },
    // Add more users here, e.g.:
    // { email: 'user2@example.com', password: 'Pass@456', expectedUsername: 'User Two', label: 'user2' },
  ];

  for (const { email, password, expectedUsername, label } of loginDataset) {
    test(`TC-01P: Parameterized login — ${label}`, async ({ page, homePage, loginPage }) => {
      await page.goto(BASE_URL);
      await homePage.clickSignupLogin();
      await loginPage.login(email, password);
      await loginPage.assertNoLoginError();
      await homePage.verifyLoggedInAs(expectedUsername);
    });
  }

});
