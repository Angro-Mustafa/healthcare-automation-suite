import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { PimPage } from "../pages/PimPage";

test.describe("OrangeHRM Employee Management", () => {
    let loginPage: LoginPage;
    let pimPage: PimPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        pimPage = new PimPage(page);

        await loginPage.goto();
        await loginPage.login("Admin", "admin123");
    });

    test("should add a new employee successfully", async () => {
        const firstName = "TestUser" + Date.now();
        const lastName = "Auto";

        await pimPage.gotoAddEmployee();
        await pimPage.addEmployee(firstName, lastName);
    });

    test("should search for an existing employee", async () => {
        // Search for a known employee or one just created (simplified for demo)
        // Using "Admin" user usually linked to an employee, or generic search

        await pimPage.gotoEmployeeList();
        // Assuming "Odis" exists in default data, or we could use the created one if we chain tests
        // For independence, let's just create one then search, or search generic.

        // Let's create one first to be safe
        const firstName = "SearchMe" + Date.now();
        const lastName = "Test";
        await pimPage.gotoAddEmployee();
        await pimPage.addEmployee(firstName, lastName);

        // Now search
        await pimPage.gotoEmployeeList();
        await pimPage.searchEmployee(firstName);
        await pimPage.verifyEmployeeFound(firstName);
    });
});
