// Import Playwright module
import { test, expect } from '@playwright/test'

const searchKeywords = ['Playwright TypeScript by Testers Talk', 'Cypress by Testers Talk', 'API Testing by Testers Talk'];

for (const searchKeyword of searchKeywords) {
    test(`Parameterize Tests in Playwright ${searchKeyword}`, async ({ page }) => {
        // Go to URL
        await page.goto('https://search.brave.com/');

        //Search with Keywords
        await page.getByTestId('searchbox').fill(searchKeyword);  // in this line we are locating where is search and entering input into it using fill()
        await page.getByTestId('searchbox').press('Enter');    //this ine is to press enter button in keyboard press('enter')

        //Click on playlist
        await page.getByRole('link', { name: searchKeyword }).first().click();

        //validate web page title
        await expect(page).toHaveTitle(searchKeyword+' ✅ - YouTube');
    })
}