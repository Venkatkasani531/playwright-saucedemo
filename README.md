# Playwright SauceDemo Tests

Automated UI tests for https://www.saucedemo.com using Playwright and TypeScript.

## What is covered
- Login with a valid user
- Login with a locked-out user (error message)
- Login with a wrong password (error message)
- Empty username and empty password (error messages)
- Add an item to the cart
- API tests: GET, POST, PUT, PATCH and DELETE

## Tech used
Playwright, TypeScript, Page Object Model, GitHub Actions (CI)

## Structure
- pages/LoginPage.ts is the page object for the login page
- tests/login.spec.ts holds the test cases
- tests/cart.spec.ts and tests/api.spec.ts hold the cart and API tests

## How to run
    npm install
    npx playwright install
    npx playwright test

## Author
Venkat Kasani, QA Engineer