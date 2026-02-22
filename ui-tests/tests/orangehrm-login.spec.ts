import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";

test.describe("OrangeHRM Login", () => {
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        await loginPage.goto();
    });

    test("should login successfully with valid credentials", async () => {
        await loginPage.login("Admin", "admin123");
        await dashboardPage.verifyLoaded();
    });

    test("should show error with invalid credentials", async () => {
        await loginPage.login("Admin", "InvalidPass", false);
        await loginPage.verifyLoginFailure();
    });

    test("should logout successfully", async () => {
        await loginPage.login("Admin", "admin123");
        await dashboardPage.logout();
    });
});
