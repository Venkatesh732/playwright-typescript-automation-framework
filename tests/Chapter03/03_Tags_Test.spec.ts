import {test, expect} from '@playwright/test'

//write a test
test("My First Playwright TypeScript Test 1",{tag :['@SmokeTesting']}, async({page})=>{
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

test("My First Playwright TypeScript Test 2",{tag :['@SmokeTesting','@RegressionTesting']}, async({page})=>{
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

test("My First Playwright TypeScript Test 3",{tag :['@RegressionTesting']}, async({page})=>{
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