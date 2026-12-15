import {test, expect} from '@playwright/test'

//write a test
test("My First Playwright TypeScript Test", async({page})=>{
    // Go to URL
    await page.goto('https://www.youtube.com/@testerstalk');

    //Screenshot Element
   await page.locator("#page-header-container").screenshot({path:"./Screenshots/ScreenshotElement.png"});

    // Page ScreenShot
    await page.screenshot({path:'./Screenshots/PageScreenshot.png'});   // this takes screenshot of page which is visible in screen like how much is visible after opening the URL

    // Full Page Screenshot
    await page.screenshot({path:'./Screenshots/FullPageScreenshot.png', fullPage:true});

})