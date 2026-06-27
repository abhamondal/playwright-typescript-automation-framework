import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
 readonly page: Page;
 readonly title: Locator;
 readonly inventoryItems: Locator;
 readonly cartBadge: Locator;

    constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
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
}