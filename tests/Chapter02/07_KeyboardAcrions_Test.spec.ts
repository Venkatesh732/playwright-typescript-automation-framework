// Import Playwright module
import {test, expect} from '@playwright/test'

//write a test
test("Keyboard Actions in playwright", async({page})=>{
    // Go to URL
    await page.goto('https://www.google.com/');


    //enter action from keyboard
    // await page.getByLabel('Search',{exact:true}).first().click();
    // await page.getByLabel('Search',{exact:true}).fill("Playwright by testers talk");
    // await page.getByLabel('Search',{exact:true}).first().press('Enter');

    // //select and delete from keyboard     Control+A and Delete 
    // await page.getByLabel('Search',{exact:true}).first().click();
    // await page.keyboard.press('Control+A');
    // await page.keyboard.press('Delete');

    //Press Tab and Enter
    await page.getByLabel('Search',{exact:true}).first().click();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');


})
