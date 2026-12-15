// Import Playwright module
import {test, expect} from '@playwright/test'

//write a test
test("Test 1", async({page})=>{
    // Go to URL
    await page.goto('https://search.brave.com/');

    //Search with Keywords
    await page.getByTestId('searchbox').fill('Playwright TypeScript by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
    await page.getByTestId('searchbox').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
    await page.getByRole('link', { name: 'Playwright TypeScript by Testers Talk' }).first().click();

    //validate web page title
    await expect(page).toHaveTitle('Playwright TypeScript by Testers Talk ✅ - YouTube');
})

test("Test 2", async({page})=>{
    expect(true).toBe(false); // in this like we are making the test to be failed
})

test("Test 3", async({page})=>{
    expect(true).toBe(false);
})