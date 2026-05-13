import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object Model for the Home Page
 */
export class HomePage {
  readonly page: Page;

  // Locators
  readonly signupLoginLink: Locator;
  readonly productsLink: Locator;
  readonly loggedInAsText: Locator;
  readonly deleteAccountLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signupLoginLink = page.locator("a[href='/login']");
    this.productsLink = page.locator("a[href='/products']");
    this.loggedInAsText = page.locator("a:has-text('Logged in as')");
    this.deleteAccountLink = page.locator("a[href='/delete_account']");
  }

  /** Navigate to the home page */
  async navigateToHomePage(): Promise<void> {
    await this.page.goto('/');
  }

  /** Click the Signup / Login link */
  async clickSignupLogin(): Promise<void> {
    await this.signupLoginLink.click();
  }

  /** Click the Products link */
  async clickProducts(): Promise<void> {
    await this.productsLink.click();
  }

  /**
   * Assert that the "Logged in as <username>" indicator is visible.
   * Uses Playwright's built-in auto-waiting via expect().
   */
  async verifyLoggedInAs(username: string): Promise<void> {
    await expect(this.loggedInAsText).toContainText(username);
  }

  /** Click the Delete Account link */
  async clickDeleteAccount(): Promise<void> {
    await this.deleteAccountLink.click();
  }
}
