import { type Page, type Locator, expect } from "@playwright/test";

export class DashboardPage {
    readonly page: Page;
    readonly userDropdown: Locator;
    readonly logoutButton: Locator;
    readonly headerTitle: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userDropdown = page.locator(".oxd-userdropdown-tab");
        this.logoutButton = page.getByRole("menuitem", { name: "Logout" });
        this.headerTitle = page.getByRole("heading", { name: "Dashboard" });
    }

    async verifyLoaded() {
        await expect(this.headerTitle).toBeVisible();
    }

    async logout() {
        await this.userDropdown.click();
        await this.logoutButton.click();
        await expect(this.page).toHaveURL(/login/);
    }
}
