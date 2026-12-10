# Playwright SauceDemo Tests

Automated UI tests for https://www.saucedemo.com using Playwright and TypeScript.

## What is covered
- Login with a valid user
- Login with a locked-out user (error message)
- Login with a wrong password (error message)

## Structure
- pages/LoginPage.ts is the page object for the login page
- tests/login.spec.ts holds the test cases

## How to run
    npm install
    npx playwright install
    npx playwright test

## Author
Venkat Kasani, QA Engineer