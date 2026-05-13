import { test } from '../../fixtures/base.fixture';

const BASE_URL = process.env.BASE_URL || 'https://www.automationexercise.com';

/**
 * UI Registration Test
 * Mirrors: UITests.Test04_RegisterNewUser
 */

test.describe('Registration @ui @register', () => {

  /**
   * TC-04: Register a new user and delete the account
   * Uses a timestamp-based email to guarantee uniqueness per run.
   */
  test('TC-04: Register new user and delete account', async ({
    page,
    homePage,
    loginPage,
    signupPage,
  }) => {
    const timestamp = Date.now();
    const name = 'AutoKres User';
    const email = `autotest_${timestamp}@example.com`;
    const password = 'Test@123';

    // Step 1: Navigate to homepage
    await page.goto(BASE_URL);

    // Step 2: Click Signup / Login
    await homePage.clickSignupLogin();

    // Step 3: Initiate signup with name + email
    await loginPage.initiateSignup(name, email);

    // Step 4: Fill full registration form
    await signupPage.fillRegistrationForm({
      title: 'Mr',
      password,
      day: '15',
      month: '6',
      year: '1990',
      firstName: 'Auto',
      lastName: 'Test',
      company: 'Test Company',
      address1: '123 Test Street',
      address2: 'Suite 100',
      country: 'Australia',
      state: 'Victoria',
      city: 'Melbourne',
      zipcode: '3000',
      mobileNumber: '0412345678',
    });

    // Step 5: Create account
    await signupPage.clickCreateAccount();

    // Step 6: Verify "ACCOUNT CREATED!" message
    await signupPage.assertAccountCreated();

    // Step 7: Click Continue
    await signupPage.clickContinue();

    // Step 8: Verify logged in
    await homePage.verifyLoggedInAs(name);

    // Step 9: Delete account
    await homePage.clickDeleteAccount();

    // Step 10: Verify account deleted
    await signupPage.assertAccountDeleted();
  });

});
