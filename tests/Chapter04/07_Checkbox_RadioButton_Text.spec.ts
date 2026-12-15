import {test, expect} from '@playwright/test'

//write a test
test("working with CheckBox & Radio Burrons in Playwright", async({page})=>{
    // Go to URL
    await page.goto('https://jqueryui.com/checkboxradio/');

    const iframe = await page.frameLocator('[class="demo-frame"]');

    await expect(iframe.locator('[for="radio-1"]')).not.toBeChecked(); // not.toBechecked() this is check the radio button is not Checked 

    await iframe.locator('[for="radio-1"]').check(); // not.toBechecked() this is check the radio button is not Checked 

    await expect(iframe.locator('[for="radio-1"]')).toBeChecked(); // toBechecked() this is check the radio button is Checked 
})