# Playwright TypeScript Automation Framework

This is a Playwright + TypeScript automation framework built from scratch for UI and API testing practice. The framework follows Page Object Model design and supports cross-browser execution, reusable fixtures, test data management, environment configuration, and HTML reporting.

## Tech Stack

* Playwright
* TypeScript
* Node.js
* Page Object Model
* GitHub Actions-ready structure
* HTML Reporting

## Features

* UI automation using Playwright
* Cross-browser testing on Chromium, Firefox, and WebKit
* Page Object Model implementation
* Reusable page fixtures
* Test data separation
* Environment configuration
* Screenshots, videos, and traces on failure
* HTML test reports
* Smoke and regression test tagging

## Project Structure

```text
playwright-ts-qa-framework
├── config
│   └── env.ts
├── fixtures
│   └── pageFixtures.ts
├── pages
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   └── CartPage.ts
├── test-data
│   ├── loginData.ts
│   └── productData.ts
├── tests
│   └── ui
│       ├── login.spec.ts
│       └── addToCart.spec.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Test Scenarios Covered

* Valid user login
* Invalid user login error validation
* Add product to cart
* Verify cart page
* Verify correct product is added to cart

## Installation

```bash
npm install
```

## Run Tests

Run all tests:

```bash
npm test
```

Run tests in headed mode:

```bash
npm run test:headed
```

Run by browser:

```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

Run specific test file:

```bash
npx playwright test tests/ui/addToCart.spec.ts
```

## View HTML Report

```bash
npm run report
```

## Framework Highlights

This framework demonstrates:

* Clean test design using Page Object Model
* Reusable page actions and validations
* Separation of test data from test logic
* Environment-based configuration
* Cross-browser test execution
* Playwright fixtures for page object creation
* Maintainable and scalable automation structure

## Author

Abha Singh
QA Automation Engineer | Playwright | TypeScript | Selenium | API Testing
