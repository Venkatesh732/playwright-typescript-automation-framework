// Import Playwright module
import {test, expect} from '@playwright/test'

//write a test

test.describe('SmokeTesting', async()=>{
test("Test 1", async({page})=>{
    // Go to URL
    await page.goto('https://search.brave.com/');

    //Search with Keywords

    await page.getByTestId('searchbox').fill('Playwright by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
    await page.getByTestId('searchbox').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
    await page.getByRole('link', { name: 'playlist Playwright TypeScript by Testers Talk' }).first().click();

    //validate web page title
    await expect(page).toHaveTitle('Playwright TypeScript by Testers Talk ✅ - YouTube');
})
})

test.describe('RegressionTesting', async()=>{
test("Test 2", async({page})=>{
    // Go to URL
    await page.goto('https://search.brave.com/');

    //Search with Keywords

    await page.getByTestId('searchbox').fill('Playwright by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
    await page.getByTestId('searchbox').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
    await page.getByRole('link', { name: 'playlist Playwright TypeScript by Testers Talk' }).first().click();

    //validate web page title
    await expect(page).toHaveTitle('Playwright TypeScript by Testers Talk ✅ - YouTube');
})

test("Test 3", async({page})=>{
    // Go to URL
    await page.goto('https://search.brave.com/');

    //Search with Keywords

    await page.getByTestId('searchbox').fill('Playwright by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
    await page.getByTestId('searchbox').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
    await page.getByRole('link', { name: 'playlist Playwright TypeScript by Testers Talk' }).first().click();

    //validate web page title
    await expect(page).toHaveTitle('Playwright TypeScript by Testers Talk ✅ - YouTube');
})

test("Test 4", async({page})=>{
    // Go to URL
    await page.goto('https://search.brave.com/');

    //Search with Keywords

    await page.getByTestId('searchbox').fill('Playwright by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
    await page.getByTestId('searchbox').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
    await page.getByRole('link', { name: 'playlist Playwright TypeScript by Testers Talk' }).first().click();

    //validate web page title
    await expect(page).toHaveTitle('Playwright by TypeScript by Testers Talk ✅ - YouTube');
})
})
