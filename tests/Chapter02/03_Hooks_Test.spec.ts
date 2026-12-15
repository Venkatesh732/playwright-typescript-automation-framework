import {test, expect} from '@playwright/test'


test.beforeAll(async()=>{
    console.log('Running before all tests...');
});

test.beforeEach(async({page})=>{
    console.log('Running before Each tests...');
    await page.goto('https://search.brave.com/');
});

test.afterEach(async()=>{
    console.log('Running After Each tests...');
});


test.afterAll(async()=>{
    console.log('Running after all tests...');
});

//write a test
test("Test 1", async({page})=>{

    console.log('Test 1 execution started');
    // Go to URL
    //await page.goto('https://search.brave.com/');

    //Search with Keywords

    await page.getByTestId('searchbox').fill('Playwright by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
    await page.getByTestId('searchbox').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
    await page.getByRole('link', { name: 'playlist Playwright TypeScript by Testers Talk' }).first().click();

    //validate web page title
    await expect(page).toHaveTitle('Playwright TypeScript by Testers Talk ✅ - YouTube');
})

//write a test
test("Test 2", async({page})=>{

    console.log('Test 2 execution started');
    // Go to URL
    //await page.goto('https://search.brave.com/');

    //Search with Keywords

    await page.getByTestId('searchbox').fill('Playwright by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
    await page.getByTestId('searchbox').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
    await page.getByRole('link', { name: 'playlist Playwright TypeScript by Testers Talk' }).first().click();

    //validate web page title
    await expect(page).toHaveTitle('Playwright TypeScript by Testers Talk ✅ - YouTube');
})