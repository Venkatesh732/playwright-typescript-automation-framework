// // Import Playwright module
// import {test, expect} from '@playwright/test'

// //write a test
// test("My First Playwright TypeScript Test", async({page})=>{
//     // Go to URL
//     await page.goto('https://www.google.com/');

//     //Search with Keywords

//     await page.getByRole('combobox', { name: 'Search' }).fill('Playwright by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
//     await page.getByRole('combobox', { name: 'Search' }).press('Enter');    //this ine is to press enter button in keyboard press('enter')

//     //Click on playlist
//     await page.getByRole('link', { name: 'Playwright by Testers Talk' }).first().click();

//     //validate web page title
//     await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');
// })
 

//////////   Above code is commented because after the playwright by testers talk captcha is coming and it is causing the Test exceeds the 30000ms error is causing/////////

// Import Playwright module
import {test, expect} from '@playwright/test'

//write a test
test("My First Playwright TypeScript Test", async({page})=>{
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