import {test, expect} from '@playwright/test'

//write a test
test("Get text & Get Attribute value in Playwright", async({page})=>{
    // Go to URL
    await page.goto('https://github.com/BakkappaN');

    const name = await page.locator('[itemprop="name"]').textContent();
    const finalName=name?.trim();   //name?.trim() will remove the spaces u get after printing the console.log added finalname 
    console.log(`Name is : ${finalName}`);  // afetr runnong 8 and 10 lines we got spaces and text printented in below line to remove spaces we added line 9
    expect(finalName).toBe('Testers Talk');

    const attributeValue=await page.getByTestId('repositories').first().getAttribute('data-selected-links');
    console.log(`Attribute value is : ${attributeValue}`);
})