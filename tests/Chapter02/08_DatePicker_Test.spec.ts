// Import Playwright module
import {test, expect} from '@playwright/test'

//write a test
test("Selecting date value in playwright", async({page})=>{
    // Go to URL
    await page.goto('https://jqueryui.com/datepicker/');
   
    //HardCoded date
    const iframe = page.frameLocator('[class="demo-frame"]');
    //await iframe.locator('[id="datepicker"]').fill('12/03/2026');

    //selecting dynamic date
    // await iframe.locator('[id="datepicker"]').click();
    // await iframe.locator('.ui-datepicker-today').click();

    //Selecting past date
    // await iframe.locator('[id="datepicker"]').click();
    // await iframe.locator('[title="Prev"]').click();
    // await iframe.locator('text="15"').click();

    await iframe.locator('[id="datepicker"]').click();
    await iframe.locator('[title="Next"]').click();
    await iframe.locator('text="15"').click();
})
