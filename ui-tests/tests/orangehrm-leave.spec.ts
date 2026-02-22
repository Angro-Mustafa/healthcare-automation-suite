import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { LeavePage } from "../pages/LeavePage";

test.describe("OrangeHRM Leave Module", () => {
    let loginPage: LoginPage;
    let leavePage: LeavePage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        leavePage = new LeavePage(page);
        await loginPage.goto();
        await loginPage.login("Admin", "admin123");
    });

    test("should navigate to apply leave page", async ({ page }) => {
        await leavePage.gotoApply();
        await expect(page).toHaveURL(/applyLeave/);
        await expect(page.getByRole('heading', { name: 'Apply Leave' })).toBeVisible();
    });

    // Leave application usually requires specific leave types assigned to the user.
    // For the demo, we verify the form presence and navigation.
});
