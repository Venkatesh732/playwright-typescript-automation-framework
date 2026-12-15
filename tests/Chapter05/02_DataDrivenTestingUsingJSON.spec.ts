// Import Playwright module
import {test, expect} from '@playwright/test'
import testData from '../../test-data/qa/testdata.json';


type TestData = {
    TestDataSet1: {
        Skill1: string,
        Skill2: string
    },
    TestDataSet2: {
        Skill1: string,
        Skill2: string
    }
}
const typedTestData = testData as TestData;

for (const dataSetName in typedTestData) {
    const skill = typedTestData[dataSetName as keyof TestData];
    
    test(`Data Driven Testing using JSON file in Playwright: ${skill.Skill1}`, async({page})=>{
    // Go to URL
        await page.goto('https://search.brave.com/');

    //Search with Keywords
        await page.locator('[data-testid="searchbox"]').fill(skill.Skill1);  // in this line we are locating where is search and entering input into it using fill()
        await page.locator('[data-testid="searchbox"]').press('Enter');    //this ine is to press enter button in keyboard press('enter')

    //Click on playlist
        await page.getByRole('link', { name: skill.Skill1 }).first().click();

    //validate web page title
        await expect(page).toHaveTitle(skill.Skill1+ '✅ - YouTube');
})
}