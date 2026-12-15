// Import Playwright module
import {test, expect} from '@playwright/test'

//write a test
test("Read ENV file config in Playwright", async({ page })=>{
    // Go to URL
    await page.goto(`${process.env.BRAVE_URL}`);
    await page.locator('[data-testid="searchbox"]').fill('Playwright TypeScript by Testers Talk');
    //Search with Keywords
    //await page.getByTestId('searchbox').fill('Playwright TypeScript by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
    await page.locator('[data-testid="searchbox"]').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
    await page.getByRole('link', { name: 'Playwright TypeScript by Testers Talk' }).first().click();

    //validate web page title
    await expect(page).toHaveTitle('Playwright TypeScript by Testers Talk ✅ - YouTube');
})