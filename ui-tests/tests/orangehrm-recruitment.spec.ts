import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { RecruitmentPage } from "../pages/RecruitmentPage";

test.describe("OrangeHRM Recruitment Module", () => {
    let loginPage: LoginPage;
    let recruitmentPage: RecruitmentPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        recruitmentPage = new RecruitmentPage(page);
        await loginPage.goto();
        await loginPage.login("Admin", "admin123");
    });

    test("should add a new candidate successfully", async () => {
        await recruitmentPage.goto();
        const firstName = "Test" + Date.now();
        await recruitmentPage.addCandidate(firstName, "Candidate", `test${Date.now()}@example.com`);
        // Basic verification of successful navigation/state
        await expect(recruitmentPage.page).toHaveURL(/addCandidate/);
    });
});
