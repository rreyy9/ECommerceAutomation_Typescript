import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object Model for the Login / Signup Page
 */
export class LoginPage {
  readonly page: Page;

  // Login section
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly loginErrorMessage: Locator;

  // Signup section
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.loginEmailInput = page.locator("input[data-qa='login-email']");
    this.loginPasswordInput = page.locator("input[data-qa='login-password']");
    this.loginButton = page.locator("button[data-qa='login-button']");
    this.loginErrorMessage = page.locator("p:has-text('Your email or password is incorrect')");

    this.signupNameInput = page.locator("input[data-qa='signup-name']");
    this.signupEmailInput = page.locator("input[data-qa='signup-email']");
    this.signupButton = page.locator("button[data-qa='signup-button']");
  }

  /** Fill email and password then click Login */
  async login(email: string, password: string): Promise<void> {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  /** Assert no login error is visible */
  async assertNoLoginError(): Promise<void> {
    await expect(this.loginErrorMessage).not.toBeVisible();
  }

  /** Fill name and email then click Signup to initiate registration */
  async initiateSignup(name: string, email: string): Promise<void> {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }
}
