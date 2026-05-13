import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object Model for the Registration (Signup) Page
 */
export class SignupPage {
  readonly page: Page;

  // Account information
  readonly titleMr: Locator;
  readonly titleMrs: Locator;
  readonly passwordInput: Locator;
  readonly dayDropdown: Locator;
  readonly monthDropdown: Locator;
  readonly yearDropdown: Locator;

  // Address information
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly companyInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;
  readonly countryDropdown: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileNumberInput: Locator;

  // Actions & confirmations
  readonly createAccountButton: Locator;
  readonly accountCreatedMessage: Locator;
  readonly continueButton: Locator;
  readonly accountDeletedMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.titleMr = page.locator('#id_gender1');
    this.titleMrs = page.locator('#id_gender2');
    this.passwordInput = page.locator('#password');
    this.dayDropdown = page.locator('#days');
    this.monthDropdown = page.locator('#months');
    this.yearDropdown = page.locator('#years');

    this.firstNameInput = page.locator('#first_name');
    this.lastNameInput = page.locator('#last_name');
    this.companyInput = page.locator('#company');
    this.address1Input = page.locator('#address1');
    this.address2Input = page.locator('#address2');
    this.countryDropdown = page.locator('#country');
    this.stateInput = page.locator('#state');
    this.cityInput = page.locator('#city');
    this.zipcodeInput = page.locator('#zipcode');
    this.mobileNumberInput = page.locator('#mobile_number');

    this.createAccountButton = page.locator("button[data-qa='create-account']");
    this.accountCreatedMessage = page.locator("h2[data-qa='account-created']");
    this.continueButton = page.locator("a[data-qa='continue-button']");
    this.accountDeletedMessage = page.locator("h2[data-qa='account-deleted']");
  }

  /** Select title radio button */
  async selectTitle(title: 'Mr' | 'Mrs'): Promise<void> {
    if (title === 'Mr') {
      await this.titleMr.check();
    } else {
      await this.titleMrs.check();
    }
  }

  /**
   * Fill the full registration form.
   * Mirrors C# SignupPage.FillRegistrationForm() signature.
   */
  async fillRegistrationForm(options: {
    title: 'Mr' | 'Mrs';
    password: string;
    day: string;
    month: string;
    year: string;
    firstName: string;
    lastName: string;
    company: string;
    address1: string;
    address2: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
  }): Promise<void> {
    await this.selectTitle(options.title);
    await this.passwordInput.fill(options.password);
    await this.dayDropdown.selectOption(options.day);
    await this.monthDropdown.selectOption(options.month);
    await this.yearDropdown.selectOption(options.year);

    await this.firstNameInput.fill(options.firstName);
    await this.lastNameInput.fill(options.lastName);
    await this.companyInput.fill(options.company);
    await this.address1Input.fill(options.address1);
    await this.address2Input.fill(options.address2);
    await this.countryDropdown.selectOption(options.country);
    await this.stateInput.fill(options.state);
    await this.cityInput.fill(options.city);
    await this.zipcodeInput.fill(options.zipcode);
    await this.mobileNumberInput.fill(options.mobileNumber);
  }

  async clickCreateAccount(): Promise<void> {
    await this.createAccountButton.click();
  }

  async assertAccountCreated(): Promise<void> {
    await expect(this.accountCreatedMessage).toBeVisible();
  }

  async clickContinue(): Promise<void> {
    await this.continueButton.click();
  }

  async assertAccountDeleted(): Promise<void> {
    await expect(this.accountDeletedMessage).toBeVisible();
  }
}
