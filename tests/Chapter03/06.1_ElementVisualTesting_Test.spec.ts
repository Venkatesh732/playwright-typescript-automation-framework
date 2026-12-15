// Import Playwright module
import {test, expect} from '@playwright/test'

//write a test
test("Element Visual Testing in Playwright", async({page})=>{
    // Go to URL
    await page.goto('https://github.com/login');

    await expect(page).toHaveScreenshot('GitHubLogin.png');
    
    const element = page.locator('[class="authentication-body authentication-body--with-form new-session"]');

    await expect(element).toHaveScreenshot('GitHubLoginform.png');

    await page.locator('#login_field').fill('Playwright with testers talk');

    await expect(element).toHaveScreenshot('GitHubLoginform.png');    


})