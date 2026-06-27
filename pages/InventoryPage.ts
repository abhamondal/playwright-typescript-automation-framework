import { Page, Locator, expect } from '@playwright/test';
import { CartPage } from './CartPage';

export class InventoryPage {
 readonly page: Page;
 readonly title: Locator;
 readonly inventoryItems: Locator;
 readonly cartBadge: Locator;
 readonly firstAddToCartButton: Locator;
readonly shoppingCartLink: Locator;

    constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.firstAddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
    }
    async getTitleText(): Promise<string> {
        return await this.title.textContent() || '';
    }

    async getInventoryItemCount(): Promise<number> {
        return await this.inventoryItems.count();
    }

    async getCartBadgeCount(): Promise<number> {

    if (!(await this.cartBadge.isVisible())) {
        return 0;
    }

    const badgeText = await this.cartBadge.textContent();

    return badgeText ? parseInt(badgeText) : 0;
} 
    async verifyInventoryPageLoaded() {
        await expect(this.title).toHaveText('Products');
    }
    async addFirstProductToCart() {
    await this.firstAddToCartButton.click();
}
async addProductToCart(productName: string) {

    const productCard = this.page.locator(
        '.inventory_item',
        {
            has: this.page.locator(
                '.inventory_item_name',
                { hasText: productName }
            )
        }
    );

    await productCard
        .locator('button')
        .click();
}

async openCart(): Promise<CartPage> {
    await this.shoppingCartLink.click();

    return new CartPage(this.page);
}
}