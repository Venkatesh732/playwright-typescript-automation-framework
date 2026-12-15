import {test, expect} from '@playwright/test'

//write a test
test("Handling Dropdown List in Playwright", async({page})=>{
    // Go to URL
    await page.goto('https://www.facebook.com/');
    await page.getByRole('link',{name: 'Create new account'}).click();

    //select Dropdown using Value
     ///Unable to perform the action because of page updated

    //Select Dropdown using Visible Text
    await page.getByLabel('Select month').click();
    await page.getByText('Jan').click();
    //Validate all the options
    await page.getByLabel('Select month').click();
    await expect(page.getByRole('option')).toHaveText([ 'January', 'February', 'March', 'April', 'May', 'June','July', 'August', 'September', 'October', 'November', 'December']);
})