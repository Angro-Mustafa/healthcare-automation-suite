import { type Page, type Locator, expect } from "@playwright/test";

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByPlaceholder("Username");
        this.passwordInput = page.getByPlaceholder("Password");
        this.loginButton = page.getByRole("button", { name: "Login" });
        this.errorMessage = page.locator(".oxd-alert-content-text");
    }

    async goto() {
        await this.page.goto("auth/login");
        await this.usernameInput.waitFor({ state: "visible" });
    }

    async enterUsername(username: string) {
        await this.usernameInput.fill(username);
    }

    async enterPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async login(username = "Admin", password = "admin123", waitAfterLogin = true) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
        if (waitAfterLogin) {
            await this.page.waitForURL(/dashboard/);
        }
    }

    async verifyLoginSuccess() {
        await expect(this.page).toHaveURL(/dashboard/);
    }

    async verifyLoginFailure() {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toHaveText("Invalid credentials");
    }
}
