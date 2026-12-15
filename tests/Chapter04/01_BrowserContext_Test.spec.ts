// Import Playwright module
import {test, expect} from '@playwright/test'

//write a test
test("My First Playwright TypeScript Test", async({page, browser})=>{
    // Go to URL
    await page.goto('https://search.brave.com/');

    //Search with Keywords
    await page.getByTestId('searchbox').fill('Playwright TypeScript by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
    await page.getByTestId('searchbox').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
    await page.getByRole('link', { name: 'Playwright TypeScript by Testers Talk' }).first().click();

    //validate web page title
    await expect(page).toHaveTitle('Playwright TypeScript by Testers Talk ✅ - YouTube');


    //New Browser Session
    const context2 = await browser.newContext();
    const page2 = await context2.newPage();
     // Go to URL
    await page2.goto('https://search.brave.com/');

    //Search with Keywords
    await page2.getByTestId('searchbox').fill('Playwright TypeScript by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
    await page2.getByTestId('searchbox').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
    await page2.getByRole('link', { name: 'Playwright TypeScript by Testers Talk' }).first().click();

    //validate web page title
    await expect(page2).toHaveTitle('Playwright TypeScript by Testers Talk ✅ - YouTube');

    
    //Create new Tab
    const tab = await context2.newPage();
     await tab.goto('https://search.brave.com/');

    //Search with Keywords
    await tab.getByTestId('searchbox').fill('Playwright TypeScript by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
    await tab.getByTestId('searchbox').press('Enter');    //this ine is to press enter button in keyboard press('enter')

})