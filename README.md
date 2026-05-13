# E-Commerce Playwright — TypeScript

Playwright + TypeScript test suite for [Automation Exercise](https://www.automationexercise.com).

---

## Prerequisites

- Node.js 18+
- npm

---

## Setup

### 1. Install dependencies

```powershell
npm install
```

### 2. Install browser binaries

```powershell
npx playwright install
```

### 3. Configure environment

```powershell
copy .env.example .env
# edit .env as needed
```

---

## Running Tests

```powershell
# All tests (all browsers)
npx playwright test

# By tag
npx playwright test --grep @login
npx playwright test --grep @search
npx playwright test --grep @register
npx playwright test --grep @api

# Single browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright test --project=edge

# Headed mode (watch the browser)
npx playwright test --headed

# HTML report
npx playwright test --reporter=html
npm run report          # opens the last report
```

---

## Project Structure

```
ecommerce-playwright-ts/
├── .env.example                # copy to .env and fill in
├── playwright.config.ts        # browsers, timeouts, reporters
├── fixtures/
│   └── base.fixture.ts         # page object fixtures
├── pages/
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── SignupPage.ts
│   └── ProductsPage.ts
├── helpers/
│   └── APIHelper.ts            # wraps Playwright APIRequestContext
└── tests/
    ├── ui/
    │   ├── login.spec.ts       # TC-01, TC-01P
    │   ├── search.spec.ts      # TC-02, TC-02P
    │   └── register.spec.ts    # TC-04
    └── api/
        ├── products.spec.ts    # TC-03, TC-03P
        └── users.spec.ts       # TC-05, TC-05P
```

---

## Test Tags

| Tag | Description |
|---|---|
| `@login` | Login tests |
| `@search` | Product search tests |
| `@register` | User registration tests |
| `@api` | API tests |
| `@ui` | All UI / browser tests |

---

## Assumptions and Limitations

### Assumptions

1. The test site (https://www.automationexercise.com) is accessible and operational
2. A pre-existing test account is required for login tests:
   - Email: `kresuser@example.com`
   - Password: `Test@123`
   - Username: `Kres User`
3. If the default credentials are invalid, create the account manually on the site first

### Limitations

1. Login tests depend on the above account existing on the site
2. Registration tests use a unique timestamp-based email per run and clean up by deleting the account afterward
3. Edge requires Microsoft Edge to be installed — it uses the `msedge` channel, not the bundled Chromium
4. HTML report and traces are saved to `test-results/` after every run (configured in `playwright.config.ts`)
5. No multi-environment support — base URLs are set via `.env` only

---

## Mobile Emulation

Playwright has built-in mobile device emulation — no Appium or physical device required. Emulated devices are configured in `playwright.config.ts` under `projects`:

```typescript
{
  name: 'mobile-chrome',
  use: { ...devices['Pixel 7'] },
},
{
  name: 'mobile-safari',
  use: { ...devices['iPhone 15'] },
},
```

Then run just those projects:

```powershell
npx playwright test --project=mobile-chrome
npx playwright test --project=mobile-safari
```

Available devices cover the full Playwright device registry. Note that the target site must be responsive for mobile emulation results to be meaningful.

---

## Key Features

| Area | This project |
|---|---|
| Waits | Playwright auto-waiting — no manual `WebDriverWait` |
| API testing | Built-in `APIRequestContext` via `APIHelper` |
| Parallel tests | Native Playwright workers |
| Cross-browser | Chromium, Firefox, WebKit, Edge |
| Mobile emulation | Built-in via `devices` in `playwright.config.ts` |
| Reporting | HTML report + trace viewer |
| Config | `.env` files |
| Screenshots | On failure + optional video recording |
| Traces | Retained on failure for debugging |

---

## Test Case Mapping

| Test ID | Spec File | Tag | Description |
|---|---|---|---|
| TC-01 | `login.spec.ts` | `@login` | Login with valid credentials |
| TC-01P | `login.spec.ts` | `@login` | Parameterized login |
| TC-02 | `search.spec.ts` | `@search` | Search product |
| TC-02P | `search.spec.ts` | `@search` | Parameterized search (Dress / Jeans / Shirt) |
| TC-02X | `search.spec.ts` | `@search` | Cross-browser search |
| TC-04 | `register.spec.ts` | `@register` | Register new user |
| TC-03 | `products.spec.ts` | `@api` | GET all products list |
| TC-03P | `products.spec.ts` | `@api` | Parameterized endpoint checks |
| TC-05 | `users.spec.ts` | `@api` | POST create user account |
| TC-05P | `users.spec.ts` | `@api` | Parameterized user creation |
