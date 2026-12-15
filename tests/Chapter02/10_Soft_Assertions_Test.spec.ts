// Import Playwright module
import {test, expect} from '@playwright/test'

//write a test
test("Hard Assertions in playwright", async({page})=>{
    // Go to URL
    await page.goto('https://www.youtube.com/');

    //Visible, editable, enabled, empty
    await expect(page.getByPlaceholder('Search',{exact:true}).first()).toBeVisible();
    await expect(page.getByPlaceholder('Search',{exact:true}).first()).toBeEditable();
    await expect(page.getByPlaceholder('Search',{exact:true}).first()).toBeEnabled();
    await expect(page.getByPlaceholder('Search',{exact:true}).first()).toBeEmpty();

    //Verify URl, title, text,count
    await page.getByPlaceholder('Search',{exact:true}).first();
    await page.getByPlaceholder('Search',{exact:true}).first().fill('playwright by testers talk');
    await page.getByPlaceholder('Search',{exact:true}).first().press("Enter");

    await expect(page).toHaveURL('https://www.youtube.com/results?search_query=playwright+by+testers+talk');

    await expect.soft(page).toHaveTitle('playwright in by testers talk - YouTube');

    await expect(page.getByText('Testers Talk',{exact:true}).first()).toHaveText('Testers Talk');

    //await expect(page.locator('span[role="text"]')).toHaveCount(4);

    //await expect(page.locator('span[role="text"]')).toBeDisabled(); 
})
