import { type Page, type Locator, expect } from "@playwright/test";

export class AdminPage {
    readonly page: Page;
    readonly addUserButton: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly userRoleDropdown: Locator;
    readonly statusDropdown: Locator;
    readonly employeeNameInput: Locator;
    readonly saveButton: Locator;
    readonly searchUsernameInput: Locator;
    readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addUserButton = page.getByRole("button", { name: "Add" });
        this.usernameInput = page.locator("div.oxd-input-group:has-text('Username') input");
        this.passwordInput = page.locator("div.oxd-input-group:has-text('Password') input").first();
        this.confirmPasswordInput = page.locator("div.oxd-input-group:has-text('Confirm Password') input");
        this.userRoleDropdown = page.locator("div.oxd-input-group:has-text('User Role') div.oxd-select-text");
        this.statusDropdown = page.locator("div.oxd-input-group:has-text('Status') div.oxd-select-text");
        this.employeeNameInput = page.getByPlaceholder("Type for hints...");
        this.saveButton = page.getByRole("button", { name: "Save" });

        this.searchUsernameInput = page.locator("div.oxd-input-group:has-text('Username') input").first();
        this.searchButton = page.getByRole("button", { name: "Search" });
    }

    async goto() {
        await this.page.goto("admin/viewSystemUsers");
    }

    async addUser(role: string, status: string, empName: string, username: string, pass: string) {
        await this.addUserButton.click();

        // Select Role
        await this.userRoleDropdown.click();
        await this.page.getByRole('option', { name: role }).click();

        // Select Status
        await this.statusDropdown.click();
        await this.page.getByRole('option', { name: status }).click();

        // Employee matching
        await this.employeeNameInput.fill(empName);
        await this.page.locator('.oxd-autocomplete-dropdown').waitFor();
        await this.page.locator('.oxd-autocomplete-option').first().click();

        await this.usernameInput.fill(username);
        await this.passwordInput.fill(pass);
        await this.confirmPasswordInput.fill(pass);

        await this.saveButton.click();
    }

    async searchUser(username: string) {
        await this.searchUsernameInput.fill(username);
        await this.searchButton.click();
    }

    async verifyUserInList(username: string) {
        await expect(this.page.getByRole("cell", { name: username }).first()).toBeVisible();
    }
}
