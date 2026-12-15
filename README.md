# Playwright E2E Tests: Buy and Checkout Flow

![Playwright Tests](https://github.com/Jason-DuPlessis/playwright-checkout-tests/actions/workflows/playwright.yml/badge.svg)

End-to-end tests for an e-commerce site, written in JavaScript with Playwright
and the Page Object Model.

**[View the latest test report](https://jason-duplessis.github.io/playwright-checkout-tests/)**

![Test report](docs/report.png)

## What it tests
- Login with a valid account
- Finding products and adding items to the cart
- Cart verification
- Checkout: choosing a country and placing the order
- Order confirmation on the thank-you page and in order history

## Tech
- Playwright (JavaScript, CommonJS)
- Page Object Model: `loginPage`, `homePage`, `cartPage`, `paymentPage`,
  `thankYouPage`, `ordersPage`
- Test data in `testData/testData.json`
- GitHub Actions for CI, GitHub Pages for the published report

## Run it locally
```bash
git clone https://github.com/Jason-DuPlessis/playwright-checkout-tests.git
cd playwright-checkout-tests
npm install
npx playwright install
npx playwright test
npx playwright show-report
```

## Demo account
The tests run against a public practice site
(https://rahulshettyacademy.com/client) using a throwaway account
created only for testing:

- Email: `mytestdemomail@proton.me`
- Password: `1amatestpassworD`