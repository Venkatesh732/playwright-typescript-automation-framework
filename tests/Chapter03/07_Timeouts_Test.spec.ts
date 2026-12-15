// Import Playwright module
import {test, expect} from '@playwright/test'

//write a test
test("Parameterization Tests in Playwright", async({page})=>{

    test.setTimeout(60000);   // test need to be completed under 1 min
    // Go to URL
    await page.goto('https://search.brave.com/');

    //Search with Keywords
    await page.getByTestId('searchbox').fill('Playwright TypeScript by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
    await page.getByTestId('searchbox').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
    await page.getByRole('link', { name: 'Playwright TypeScript by Testers Talk' }).first().click({timeout:25000}); //action timeout : click need to be completed under 25seconds

    //validate web page title
    await expect(page).toHaveTitle('Playwright TypeScript by Testers Talk ✅ - YouTube',{timeout:45000}); //this locator need to find the title text under 45seconds
})