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