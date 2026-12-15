// Import Playwright module
import {test, expect} from '@playwright/test'

//write a test
test("Visual Testing in Playwright", async({page})=>{
    // Go to URL
    await page.goto('https://github.com/login');

    await expect(page).toHaveScreenshot('GitHubLogin.png');

    await page.locator('#login_field').fill('Playwright with testers talk');

    await expect(page).toHaveScreenshot('GitHubLogin.png');

})