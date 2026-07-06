import { test, expect } from '../../fixtures/pageFixtures';
import { users } from '../../test-data/loginData';

test.describe('Add To Cart Tests', () => {

  test('@smoke user should add product to cart', async ({
    loginPage
  }) => {
await loginPage.navigateToLoginPage();
    const inventoryPage = await loginPage.login(
      users.standard.username,
      users.standard.password
    );   
    await inventoryPage.verifyInventoryPageLoaded();   
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    const cartPage = await inventoryPage.openCart();
    await cartPage.verifyCartPageLoaded();
    await expect(cartPage.page).toHaveURL(/cart.html/);
    await expect(cartPage.cartItems).toHaveCount(1);
  });

});