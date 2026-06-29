import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { users } from '../../test-data/loginData';

test.describe('Sauce Demo Login Tests', () => {
  test('@smoke valid user should login successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    const inventoryPage = await loginPage.login(
  users.standard.username,
  users.standard.password
);


    await expect(page).toHaveURL(/inventory.html/);
    await inventoryPage.verifyInventoryPageLoaded();
  });

  test('@regression invalid user should see error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
  users.invalid.username,
  users.invalid.password);

    await loginPage.verifyLoginError('Username and password do not match');
  });
});