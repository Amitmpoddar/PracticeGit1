import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('Authenticate User', async ({ page }) => {

  await page.goto(`${process.env.BASE_URL}`);

  //await page.locator('#username').fill(process.env.USERNAME!);

  //await page.locator('#password').fill(process.env.PASSWORD!);

  //await page.locator("button[type='submit']").click();

  // Wait until login is complete
 // await expect(page).toHaveURL(/dashboard/);

  // Verify user is logged in
 // await expect(page.locator("text=Dashboard")).toBeVisible();

  // Save authentication state
  await page.context().storageState({
    path: authFile
  });

});