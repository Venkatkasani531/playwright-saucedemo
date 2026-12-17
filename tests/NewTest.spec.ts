import { test, expect } from '@playwright/test';

test('navigate to Playwright and click Get started', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.waitForTimeout(3000);

  await page.getByRole('link', { name: 'Get started' }).click();
  await page.waitForTimeout(3000);

  await expect(page).toHaveURL(/\/docs\/intro/);
  await expect(page.getByRole('heading', { name: 'Installation', exact: true })).toBeVisible();
});
