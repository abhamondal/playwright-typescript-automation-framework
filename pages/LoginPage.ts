import { Page, Locator, expect } from '@playwright/test';
import { env } from '../config/env';
import { InventoryPage } from './InventoryPage';

export class LoginPage {

    readonly page: Page;

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async navigateToLoginPage() {
        await this.page.goto(env.baseUrl);
    }

    async login(
        username: string,
        password: string
    ): Promise<InventoryPage> {

        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();

        return new InventoryPage(this.page);
    }

    async verifyLoginError(expectedMessage: string) {
        await expect(this.errorMessage)
            .toContainText(expectedMessage);
    }

    async getErrorMessage(): Promise<string> {
        return await this.errorMessage.textContent() || '';
    }
}