import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Sauce Demo Login Tests', () => {
  test('@smoke valid user should login successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    const inventoryPage = await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    await expect(page).toHaveURL(/inventory.html/);
    await inventoryPage.verifyInventoryPageLoaded();
  });

  test('@regression invalid user should see error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login('invalid_user', 'invalid_password');

    await loginPage.verifyLoginError('Username and password do not match');
  });
});