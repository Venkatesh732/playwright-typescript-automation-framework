// Import Playwright module
import {test, expect} from '@playwright/test'

import path from 'path';
import {readExcelFile} from '../../src/utils/ExcelHelper';

const filePath = path.join(__dirname, '../../test-data/qa/TestData.xlsx');
const records = readExcelFile(filePath);



for (const record of records) {
     test(`Data Driven Testing using EXCEL file in Playwright: ${record.Skill1}`, async({page})=>{
    // Go to URL
        await page.goto('https://search.brave.com/');

    //Search with Keywords
        await page.locator('[data-testid="searchbox"]').fill(record.Skill1);  // in this line we are locating where is search and entering input into it using fill()
        await page.locator('[data-testid="searchbox"]').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
        await page.getByRole('link', { name: record.Skill1 }).first().click();

    //validate web page title
        await expect(page).toHaveTitle(record.Skill1+ ' ✅ - YouTube');
})
}