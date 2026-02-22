import { type Page, type Locator, expect } from "@playwright/test";

export class RecruitmentPage {
    readonly page: Page;
    readonly addCandidateButton: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly saveButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addCandidateButton = page.getByRole("button", { name: "Add" });
        this.firstNameInput = page.getByPlaceholder("First Name");
        this.lastNameInput = page.getByPlaceholder("Last Name");
        this.emailInput = page.getByPlaceholder("Type here").first(); // Generic matching often needed
        this.saveButton = page.getByRole("button", { name: "Save" });
    }

    async goto() {
        await this.page.goto("recruitment/viewCandidates");
    }

    async addCandidate(first: string, last: string, email: string) {
        await this.addCandidateButton.click();
        await this.firstNameInput.fill(first);
        await this.lastNameInput.fill(last);

        // Email locator using input group matching
        const emailField = this.page.locator("div.oxd-input-group:has-text('Email') input");
        await emailField.fill(email);

        await this.saveButton.click();
    }

    async verifyCandidateCreated(first: string) {
        await expect(this.page.locator("h6:has-text('Application Stage')")).toBeVisible();
        await expect(this.page.locator(".orangehrm-recruitment-status")).toContainText("Status: Shortlisted"); // Or similar
    }
}
