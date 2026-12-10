import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('logs in as the standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await page.waitForTimeout(3000);
  await expect(page).toHaveURL(/inventory/);
});

test('locked out user sees an error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('locked_out_user', 'secret_sauce');
  await page.waitForTimeout(3000);
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('wrong password shows an error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong_pass');
  await page.waitForTimeout(3000);
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

// Check that submitting an empty username shows an error.
test('empty username shows an error', async ({ page }) => {
  // Create the login page helper.
  const loginPage = new LoginPage(page);
  // Open the login page.
  await loginPage.goto();
  // Submit an empty username and the valid password.
  await loginPage.login('', 'secret_sauce');
  // Check that the username error is shown.
  await expect(page.locator('[data-test="error"]')).toContainText('Username is required');
// Finish the empty username test.
});

// Check that submitting an empty password shows an error.
test('empty password shows an error', async ({ page }) => {
  // Create the login page helper.
  const loginPage = new LoginPage(page);
  // Open the login page.s
  await loginPage.goto();
  // Submit the valid username and an empty password.
  await loginPage.login('standard_user', '');
  // Check that the password error is shown.
  await expect(page.locator('[data-test="error"]')).toContainText('Password is required');
// Finish the empty password test.
});