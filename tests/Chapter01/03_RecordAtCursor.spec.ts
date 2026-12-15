// Import Playwright module
import {test, expect} from '@playwright/test'

//write a test
test("Record at cursor test", async({page})=>{
    // Go to URL
    await page.goto('https://search.brave.com/');

    //Search with Keywords

    await page.getByTestId('searchbox').fill('Playwright by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
    await page.getByTestId('searchbox').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
    await page.getByRole('link', { name: 'playlist Playwright TypeScript by Testers Talk' }).first().click();

    //validate web page title
    await expect(page).toHaveTitle('Playwright TypeScript by Testers Talk ✅ - YouTube');


    await expect(page.getByRole('link', { name: '#1 Playwright Automation' })).toBeVisible();
    await expect(page.getByRole('link', { name: '#2 Advanced Playwright' })).toBeVisible();
    await expect(page.getByRole('link', { name: '#1 Playwright Automation Using TypeScript Full Course 2026' })).toContainText('#1 Playwright Automation Using TypeScript Full Course 2026 | Playwright TypeScript Beginner Tutorial');
    await expect(page.getByRole('link', { name: '#2 Advanced Playwright TypeScript Tutorial Full Course 2025' })).toContainText('#2 Advanced Playwright TypeScript Tutorial Full Course 2025 | Playwright Automation Tutorial');
})
