import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('add one item to the cart', async ({ page }) => {
  // Open the site and login
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  // Click "Add to cart" on the first item
  await page.locator('.inventory_item button').first().click();

  // Check that the cart icon shows 1
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});