import { type Page, type Locator, expect } from "@playwright/test";

export class PimPage {
    readonly page: Page;
    readonly addEmployeeButton: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly saveButton: Locator;
    readonly successMessage: Locator;
    readonly employeeListHeader: Locator;
    readonly employeeNameInput: Locator;
    readonly searchButton: Locator;
    readonly recordFoundText: Locator;

    constructor(page: Page) {
        this.page = page;
        // PIM Module Locators
        this.addEmployeeButton = page.getByRole("button", { name: "Add" });
        this.firstNameInput = page.getByPlaceholder("First Name");
        this.lastNameInput = page.getByPlaceholder("Last Name");
        this.saveButton = page.getByRole("button", { name: "Save" });

        // Dynamic success message toast
        this.successMessage = page.locator(".oxd-toast-content-text");

        // Employee List
        this.employeeListHeader = page.getByRole("heading", { name: "Employee Information" });
        // The search form inputs are generic, need precise locator
        this.employeeNameInput = page.locator("div.oxd-input-group__label-wrapper:has-text('Employee Name') + div input").first();
        // Or cleaner: 
        // this.employeeNameInput = page.getByPlaceholder("Type for hints...");

        this.searchButton = page.getByRole("button", { name: "Search" });
        this.recordFoundText = page.getByText("Record Found");
    }

    async gotoAddEmployee() {
        await this.page.goto("pim/addEmployee");
        await this.firstNameInput.waitFor({ state: "visible", timeout: 15000 });
    }

    async gotoEmployeeList() {
        await this.page.goto("pim/viewEmployeeList");
        await this.employeeListHeader.waitFor({ state: "visible" });
    }

    async addEmployee(firstName: string, lastName: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.saveButton.click();

        // Wait for success toast to at least exist briefly
        try {
            await this.successMessage.waitFor({ state: "visible", timeout: 5000 });
        } catch (e) {
            console.log("Success toast didn't appear or was too fast, checking URL instead");
        }

        // Success leads to Personal Details page, can be slow on demo
        await this.page.waitForURL(/viewPersonalDetails/, { timeout: 30000 });
    }


    async searchEmployee(name: string) {
        await this.gotoEmployeeList();
        const nameInput = this.page.getByPlaceholder("Type for hints...").first();
        await nameInput.waitFor({ state: "visible" });
        await nameInput.fill(name);
        await this.searchButton.click();
        // Wait for the table to refresh - usually better to wait for a specific element
        await this.page.waitForTimeout(2000); // Small buffer for initial refresh
    }

    async verifyEmployeeFound(name: string) {
        await expect(this.page.getByRole("cell", { name: name }).first()).toBeVisible({ timeout: 15000 });
    }
}
