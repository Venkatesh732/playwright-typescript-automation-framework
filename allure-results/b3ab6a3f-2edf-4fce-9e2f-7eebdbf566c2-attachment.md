# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter05\02_DataDrivenTestingUsingJSON.spec.ts >> Data Driven Testing using JSON file in Playwright: JavaScript by Testers Talk
- Location: tests\Chapter05\02_DataDrivenTestingUsingJSON.spec.ts:21:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('link', { name: 'skill.Skill1' }).first()
    - waiting for "https://search.brave.com/search?q=skill.Skill1%0D%0A&source=web" navigation to finish...
    - navigated to "https://search.brave.com/search?q=skill.Skill1%0D%0A&source=web"

```

# Test source

```ts
  1  | // Import Playwright module
  2  | import {test, expect} from '@playwright/test'
  3  | import testData from '../../test-data/qa/testdata.json';
  4  | 
  5  | 
  6  | type TestData = {
  7  |     TestDataSet1: {
  8  |         Skill1: string,
  9  |         Skill2: string
  10 |     },
  11 |     TestDataSet2: {
  12 |         Skill1: string,
  13 |         Skill2: string
  14 |     }
  15 | }
  16 | const typedTestData = testData as TestData;
  17 | 
  18 | for (const dataSetName in typedTestData) {
  19 |     const skill = typedTestData[dataSetName as keyof TestData];
  20 |     
  21 |     test(`Data Driven Testing using JSON file in Playwright: ${skill.Skill1}`, async({page})=>{
  22 |     // Go to URL
  23 |         await page.goto('https://search.brave.com/');
  24 | 
  25 |     //Search with Keywords
  26 |         await page.locator('[data-testid="searchbox"]').fill(skill.Skill1);  // in this line we are locating where is search and entering input into it using fill()
  27 |         await page.locator('[data-testid="searchbox"]').press('Enter');    //this ine is to press enter button in keyboard press('enter')
  28 | 
  29 |     //Click on playlist
> 30 |         await page.getByRole('link', { name: skill.Skill1 }).first().click();
     |                                                                        ^ Error: locator.click: Target page, context or browser has been closed
  31 | 
  32 |     //validate web page title
  33 |         await expect(page).toHaveTitle(skill.Skill1+ '✅ - YouTube');
  34 | })
  35 | }
```