import { Page, Locator, expect } from '@playwright/test';
export class CartPage {
    readonly page: Page;
    readonly title: Locator;
    readonly cartItems: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.locator('[data-test="title"]');
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }
    async verifyCartPageLoaded() {
    await expect(this.title).toHaveText('Your Cart');
}

async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
}

async clickCheckout() {
    await this.checkoutButton.click();
}
}