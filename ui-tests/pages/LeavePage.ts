import { type Page, type Locator, expect } from "@playwright/test";

export class LeavePage {
    readonly page: Page;
    readonly applyTab: Locator;
    readonly leaveTypeDropdown: Locator;
    readonly fromDateInput: Locator;
    readonly toDateInput: Locator;
    readonly applyButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.applyTab = page.getByRole("link", { name: "Apply" });
        this.leaveTypeDropdown = page.locator("div.oxd-select-text");
        this.fromDateInput = page.locator("div.oxd-date-input input").first();
        this.toDateInput = page.locator("div.oxd-date-input input").last();
        this.applyButton = page.getByRole("button", { name: "Apply" });
    }

    async gotoApply() {
        await this.page.goto("leave/applyLeave");
    }

    async applyLeave(type: string, from: string, to: string) {
        await this.leaveTypeDropdown.click();
        await this.page.getByRole('option', { name: type }).click();

        // OrangeHRM dates can be finicky, sometimes need clear or manual fill
        await this.fromDateInput.fill(from);
        await this.toDateInput.fill(to);

        // Click Apply
        await this.applyButton.click();
    }
}
