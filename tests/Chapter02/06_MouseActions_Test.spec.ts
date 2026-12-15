import {test, expect} from '@playwright/test'

//write a test
test("Mouse Actions", async({page})=>{
    // Go to URL
    await page.goto('https://www.google.com/search?q=playwright+by+testers+talk');

    //Left Button click
    //await page.getByRole('link',{name : 'Playwright TypeScript by Testers Talk'}).click({ button : 'left'});

    //Middle Button click
    //await page.getByRole('link',{name : 'Playwright TypeScript by Testers Talk'}).click({ button : 'middle'});

    //Left Button click
    //await page.getByRole('link',{name : 'Playwright TypeScript by Testers Talk'}).click({ button : 'right'});
  
   //Mouse Hover
   //await page.getByLabel('Search by voice').hover();
   
   //Double Click
   await page.getByLabel('Search by voice').dblclick();
})