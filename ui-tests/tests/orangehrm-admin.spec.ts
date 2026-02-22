import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { AdminPage } from "../pages/AdminPage";

test.describe("OrangeHRM Admin Module", () => {
    let loginPage: LoginPage;
    let adminPage: AdminPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        adminPage = new AdminPage(page);
        await loginPage.goto();
        await loginPage.login("Admin", "admin123");
    });

    test("should search for an existing system user", async () => {
        await adminPage.goto();
        await adminPage.searchUser("Admin");
        await adminPage.verifyUserInList("Admin");
    });

    // Note: Creating a user requires valid employee names which are dynamic. 
    // Usually we'd use an existing one from PIM.
});
