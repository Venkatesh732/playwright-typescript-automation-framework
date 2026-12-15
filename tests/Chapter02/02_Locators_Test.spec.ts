import {test, expect} from '@playwright/test'

test("Locators in Playwright", async({page})=>{//write a test

    // Go to URL
    //await page.goto('https://github.com/BakkappaN');

    //getByRole
    //await page.getByRole('link', {name: 'Sign in'}).click();

    //getByLabel
    //await page.getByLabel('Homepage', { exact : true}).first().click();

    //getByAltText
    //await page.getByAltText("View BakkappaN's full-sized avatar").click();

    //getByTestId
    //await page.getByTestId("repositories").first().click();
    
    //getByText
    //await page.getByText("Sign up").click();

    //getByPlaceHolder
    //await page.goto('http://youtube.com/@testerstalk');
    //await page.getByPlaceholder('search').fill('testerstalk');
   //await page.getByPlaceholder('search').click();

    //XPath
   // await page.locator("//input[@name='search_query']").fill('testers talk');

    //CSS Selector
   // await page.locator('input[name="search_query"]').first().fill('testers talk');
    

   //getByTitle
   await page.goto('https://search.brave.com/');
   await page.getByTitle('Search',{exact:true}).fill('playwright with testers talk');
   
})