# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter05\01_ReadENVFile_Test.spec.ts >> Read ENV file config in Playwright
- Location: tests\Chapter05\01_ReadENVFile_Test.spec.ts:5:1

# Error details

```
Error: locator.press: Target page, context or browser has been closed
Call log:
  - waiting for getByTestId('[data-testid="searchbox"]')

```

# Test source

```ts
  1  | // Import Playwright module
  2  | import {test, expect} from '@playwright/test'
  3  | 
  4  | //write a test
  5  | test("Read ENV file config in Playwright", async({ page })=>{
  6  |     // Go to URL
  7  |     await page.goto(`${process.env.BRAVE_URL}`);
  8  |     await page.locator('[data-testid="searchbox"]').fill('Playwright TypeScript by Testers Talk');
  9  |     //Search with Keywords
  10 |     //await page.getByTestId('searchbox').fill('Playwright TypeScript by Testers Talk');  // in this line we are locating where is search and entering input into it using fill()
> 11 |     await page.getByTestId('[data-testid="searchbox"]').press('Enter');    //this ine is to press enter button in keyboard press('enter')
     |                                                         ^ Error: locator.press: Target page, context or browser has been closed
  12 | 
  13 |     //Click on playlist
  14 |     await page.getByRole('link', { name: 'Playwright TypeScript by Testers Talk' }).first().click();
  15 | 
  16 |     //validate web page title
  17 |     await expect(page).toHaveTitle('Playwright TypeScript by Testers Talk ✅ - YouTube');
  18 | })
```