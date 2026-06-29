import { test, expect } from '../../fixtures/pageFixtures';
import { users } from '../../test-data/loginData';

test.describe('Sauce Demo Login Tests', () => {
  test('@smoke valid user should login successfully', async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();

    const inventoryPage = await loginPage.login(
  users.standard.username,
  users.standard.password
);

    await expect(loginPage.page).toHaveURL(/inventory.html/);
    await inventoryPage.verifyInventoryPageLoaded();
  });

  test('@regression invalid user should see error message', async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();

    await loginPage.login(
  users.invalid.username,
  users.invalid.password);

    await loginPage.verifyLoginError('Username and password do not match');
  });
});