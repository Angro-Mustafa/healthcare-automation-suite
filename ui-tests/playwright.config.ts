import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    fullyParallel: false, // Run sequentially for stability during debug
    forbidOnly: !!process.env.CI,
    retries: 0,
    workers: 1,
    timeout: 60000,
    reporter: [['html', { open: 'never' }], ['list'], ['allure-playwright']],
    use: {
        baseURL: 'https://opensource-demo.orangehrmlive.com/web/index.php/',
        trace: 'on',
        screenshot: 'on',
        video: 'on',
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
});
