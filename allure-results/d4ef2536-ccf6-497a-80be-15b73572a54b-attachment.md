# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter05\04_DataDrivenTestingUsingEXCEL.spec.ts >> Data Driven Testing using CSV file in Playwright: Rest Assured by Testers Talk
- Location: tests\Chapter05\04_DataDrivenTestingUsingEXCEL.spec.ts:13:6

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "Rest Assured by Testers Talk✅ - YouTube"
Received: "Rest Assured by Testers Talk☑️ - YouTube"

Call log:
  - Expect "toHaveTitle" with timeout 60000ms
    4 × locator resolved to <html class="" lang="en-us">…</html>
      - unexpected value "Brave Search"
    - waiting for navigation to finish...
    - navigated to "https://www.youtube.com/playlist?list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q"
    2 × locator resolved to <html lang="en" typography="" system-icons="" darker-dark-theme="" color-version="v2_0" typography-spacing="" darker-dark-theme-deprecate="">…</html>
      - unexpected value ""
    7 × locator resolved to <html lang="en" typography="" system-icons="" darker-dark-theme="" color-version="v2_0" typography-spacing="" darker-dark-theme-deprecate="">…</html>
      - unexpected value "Rest Assured by Testers Talk☑️ - YouTube"
  - Target page, context or browser has been closed

```

```yaml
- banner:
  - button "Guide"
  - link "YouTube Home":
    - /url: /
  - text: IN
  - button "Skip navigation"
  - search:
    - combobox "Search"
    - button "Search"
  - button "Search with your voice"
  - tooltip "tooltip"
  - button "Settings"
  - link "Sign in":
    - /url: https://accounts.google.com/ServiceLogin?service=youtube&uilel=3&passive=true&continue=https%3A%2F%2Fwww.youtube.com%2Fsignin%3Faction_handle_signin%3Dtrue%26app%3Ddesktop%26hl%3Den%26next%3Dhttps%253A%252F%252Fwww.youtube.com%252Fplaylist%253Flist%253DPLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&hl=en&ec=65620
- navigation:
  - link "Home":
    - /url: /
  - link "Shorts":
    - /url: /shorts/
  - link "Subscriptions":
    - /url: /feed/subscriptions
  - link "You":
    - /url: /feed/you
- main:
  - img "Play all"
  - button "Play all"
  - heading "Rest Assured by Testers Talk☑️" [level=1]
  - group:
    - button "by Testers Talk":
      - link "by Testers Talk":
        - /url: /@testerstalk
  - group: Playlist 26 videos 16,440 views
  - text: Rest Assured by Testers Talk Rest Assured API Testing by Testers Talk
  - button "Description. Rest Assured by Testers Talk Rest Assured API Testing by Tes...tap for more.": ...more
  - link "Play all":
    - /url: /watch?v=-HJjbich0dQ&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&pp=iAQB
  - button "Save playlist"
  - button "Share"
  - button "More actions"
  - heading "REST Assured API Testing Full Course Overview 4 minutes, 13 seconds" [level=3]:
    - link "REST Assured API Testing Full Course Overview 4 minutes, 13 seconds":
      - /url: /watch?v=-HJjbich0dQ&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=1&pp=iAQB
      - text: REST Assured API Testing Full Course Overview
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 11K 3y ago
  - button "More actions"
  - heading "Rest Assured API Automation Framework GitHub Repository 51 seconds" [level=3]:
    - link "Rest Assured API Automation Framework GitHub Repository 51 seconds":
      - /url: /watch?v=vHgjTkSn778&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=2&pp=iAQB
      - text: Rest Assured API Automation Framework GitHub Repository
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 6.1K 3y ago
  - button "More actions"
  - heading "REST Assured API Testing Tutorial Crash Course 2024 4 hours, 6 minutes" [level=3]:
    - link "REST Assured API Testing Tutorial Crash Course 2024 4 hours, 6 minutes":
      - /url: /watch?v=o9KJhGHl49M&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=3&pp=iAQB
      - text: REST Assured API Testing Tutorial Crash Course 2024
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 63K 3y ago
  - button "More actions"
  - heading "Advanced REST Assured API Automation Framework Full Course 2024 3 hours, 15 minutes" [level=3]:
    - link "Advanced REST Assured API Automation Framework Full Course 2024 3 hours, 15 minutes":
      - /url: /watch?v=kay86__5eTg&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=4&pp=iAQB
      - text: Advanced REST Assured API Automation Framework Full Course 2024
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 25K 3y ago
  - button "More actions"
  - heading "REST Assured API Testing Tutorial Chapter-01| Getting Started | POST GET Request | Validation |Logs 1 hour, 30 minutes" [level=3]:
    - link "REST Assured API Testing Tutorial Chapter-01| Getting Started | POST GET Request | Validation |Logs 1 hour, 30 minutes":
      - /url: /watch?v=H3GnfZjIv_E&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=5&pp=iAQB
      - text: REST Assured API Testing Tutorial Chapter-01| Getting Started | POST GET Request | Validation |Logs
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 7.9K 3y ago
  - button "More actions"
  - heading "REST Assured API Testing Tutorial Chapter-02 | POST Request Using File | API Chaining | JSON Path 41 minutes" [level=3]:
    - link "REST Assured API Testing Tutorial Chapter-02 | POST Request Using File | API Chaining | JSON Path 41 minutes":
      - /url: /watch?v=VL3M4_sEdQE&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=6&pp=iAQB
      - text: REST Assured API Testing Tutorial Chapter-02 | POST Request Using File | API Chaining | JSON Path
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.1K 3y ago
  - button "More actions"
  - heading "REST Assured API Testing Tutorial-03 | JSON Schema Validation,POJO's, Serialization De-Serialization 50 minutes" [level=3]:
    - link "REST Assured API Testing Tutorial-03 | JSON Schema Validation,POJO's, Serialization De-Serialization 50 minutes":
      - /url: /watch?v=jIGpZP-aWu8&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=7&pp=iAQB
      - text: REST Assured API Testing Tutorial-03 | JSON Schema Validation,POJO's, Serialization De-Serialization
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.2K 3y ago
  - button "More actions"
  - heading "REST Assured API Testing Tutorial-04 | PUT API Request | PATCH API Request | JWT (JSON Web Token) 40 minutes" [level=3]:
    - link "REST Assured API Testing Tutorial-04 | PUT API Request | PATCH API Request | JWT (JSON Web Token) 40 minutes":
      - /url: /watch?v=5ZOKjg6klG8&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=8&pp=iAQB
      - text: REST Assured API Testing Tutorial-04 | PUT API Request | PATCH API Request | JWT (JSON Web Token)
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 1.3K 3y ago
  - button "More actions"
  - heading "REST Assured API Testing Tutorial-05 | DELETE Request | Run Test from Command Prompt | Run Maven Pro 24 minutes" [level=3]:
    - link "REST Assured API Testing Tutorial-05 | DELETE Request | Run Test from Command Prompt | Run Maven Pro 24 minutes":
      - /url: /watch?v=NxOUINAV-CU&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=9&pp=iAQB
      - text: REST Assured API Testing Tutorial-05 | DELETE Request | Run Test from Command Prompt | Run Maven Pro
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 973 3y ago
  - button "More actions"
  - heading "REST Assured API Testing Tutorial Chapter-06 | Log4j Logs in Rest Assured API Automation 39 minutes" [level=3]:
    - link "REST Assured API Testing Tutorial Chapter-06 | Log4j Logs in Rest Assured API Automation 39 minutes":
      - /url: /watch?v=0AW5k3AEoK8&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=10&pp=iAQB0gcJCbIIAYcqIYzv
      - text: REST Assured API Testing Tutorial Chapter-06 | Log4j Logs in Rest Assured API Automation
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.9K 3y ago
  - button "More actions"
  - heading "REST Assured API Testing Tutorial Chapter-07 | Allure Report in API Automation 34 minutes" [level=3]:
    - link "REST Assured API Testing Tutorial Chapter-07 | Allure Report in API Automation 34 minutes":
      - /url: /watch?v=CN0SLuQBmUs&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=11&pp=iAQB0gcJCbIIAYcqIYzv
      - text: REST Assured API Testing Tutorial Chapter-07 | Allure Report in API Automation
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 5K 3y ago
  - button "More actions"
  - heading "REST Assured API Testing Tutorial Chapter-08 | Data Driven Testing in Rest Assured using JSON File 26 minutes" [level=3]:
    - link "REST Assured API Testing Tutorial Chapter-08 | Data Driven Testing in Rest Assured using JSON File 26 minutes":
      - /url: /watch?v=p8GKV_CzjvQ&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=12&pp=iAQB
      - text: REST Assured API Testing Tutorial Chapter-08 | Data Driven Testing in Rest Assured using JSON File
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 3K 3y ago
  - button "More actions"
  - heading "REST Assured API Testing Tutorial Chapter-09 | Data Driven Testing in Rest Assured using CSV 36 minutes" [level=3]:
    - link "REST Assured API Testing Tutorial Chapter-09 | Data Driven Testing in Rest Assured using CSV 36 minutes":
      - /url: /watch?v=hnNsHXwpZvU&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=13&pp=iAQB
      - text: REST Assured API Testing Tutorial Chapter-09 | Data Driven Testing in Rest Assured using CSV
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.5K 3y ago
  - button "More actions"
  - heading "REST Assured API Testing Tutorial Chapter-10 | Data Driven Testing in Rest Assured using Excel 37 minutes" [level=3]:
    - link "REST Assured API Testing Tutorial Chapter-10 | Data Driven Testing in Rest Assured using Excel 37 minutes":
      - /url: /watch?v=-FXinow5B80&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=14&pp=iAQB
      - text: REST Assured API Testing Tutorial Chapter-10 | Data Driven Testing in Rest Assured using Excel
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 4.5K 3y ago
  - button "More actions"
  - heading "REST Assured API Testing Tutorial Chapter-11 | Integrate Jenkins with GitHub | Allure Report 21 minutes" [level=3]:
    - link "REST Assured API Testing Tutorial Chapter-11 | Integrate Jenkins with GitHub | Allure Report 21 minutes":
      - /url: /watch?v=OcPWFLKA1As&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=15&pp=iAQB
      - text: REST Assured API Testing Tutorial Chapter-11 | Integrate Jenkins with GitHub | Allure Report
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 4K 3y ago
  - button "More actions"
  - heading "How to Run Tests Based on Yes or No Flag from Excel File in Automation Testing | Chapter-12|Selenium 40 minutes" [level=3]:
    - link "How to Run Tests Based on Yes or No Flag from Excel File in Automation Testing | Chapter-12|Selenium 40 minutes":
      - /url: /watch?v=0eTq3QJ0Xt8&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=16&pp=iAQB
      - text: How to Run Tests Based on Yes or No Flag from Excel File in Automation Testing | Chapter-12|Selenium
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 3K 3y ago
  - button "More actions"
  - heading "How to Retry ReRun Steps in Automation Testing Framework | Chapter-13 | Rest Assured | Selenium 14 minutes, 12 seconds" [level=3]:
    - link "How to Retry ReRun Steps in Automation Testing Framework | Chapter-13 | Rest Assured | Selenium 14 minutes, 12 seconds":
      - /url: /watch?v=MwY4VP3lQ7I&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=17&pp=iAQB0gcJCbIIAYcqIYzv
      - text: How to Retry ReRun Steps in Automation Testing Framework | Chapter-13 | Rest Assured | Selenium
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 1.9K 3y ago
  - button "More actions"
  - heading "How to Create Dynamic API Request Body in API Automation Testing Framework | Rest Assured |Chapter14 22 minutes" [level=3]:
    - link "How to Create Dynamic API Request Body in API Automation Testing Framework | Rest Assured |Chapter14 22 minutes":
      - /url: /watch?v=cR3m3Ua7nII&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=18&pp=iAQB
      - text: How to Create Dynamic API Request Body in API Automation Testing Framework | Rest Assured |Chapter14
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 3.6K 3y ago
  - button "More actions"
  - heading "How to Run Multiple TestNG Suite Files at One Click | Rest Assured | Selenium | TestNG | Chapter-15 11 minutes, 2 seconds" [level=3]:
    - link "How to Run Multiple TestNG Suite Files at One Click | Rest Assured | Selenium | TestNG | Chapter-15 11 minutes, 2 seconds":
      - /url: /watch?v=2QfqIjrhiOw&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=19&pp=iAQB
      - text: How to Run Multiple TestNG Suite Files at One Click | Rest Assured | Selenium | TestNG | Chapter-15
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 1.6K 3y ago
  - button "More actions"
  - heading "How to ReRun Retry Failed Test Programmatically in Automation Testing Framework | Chapter 16 21 minutes" [level=3]:
    - link "How to ReRun Retry Failed Test Programmatically in Automation Testing Framework | Chapter 16 21 minutes":
      - /url: /watch?v=iCoWZDLCkRw&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=20&pp=iAQB
      - text: How to ReRun Retry Failed Test Programmatically in Automation Testing Framework | Chapter 16
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.1K 3y ago
  - button "More actions"
  - heading "How to Upload File in Rest Assured API Automation Testing Tutorial | Chapter-17 11 minutes, 59 seconds" [level=3]:
    - link "How to Upload File in Rest Assured API Automation Testing Tutorial | Chapter-17 11 minutes, 59 seconds":
      - /url: /watch?v=mN-tr73ZNtQ&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=21&pp=iAQB
      - text: How to Upload File in Rest Assured API Automation Testing Tutorial | Chapter-17
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 3.4K 3y ago
  - button "More actions"
  - heading "Cookies in Rest Assured API Automation Testing Tutorial | Chapter-18 16 minutes" [level=3]:
    - link "Cookies in Rest Assured API Automation Testing Tutorial | Chapter-18 16 minutes":
      - /url: /watch?v=A-np5dftKnI&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=22&pp=iAQB
      - text: Cookies in Rest Assured API Automation Testing Tutorial | Chapter-18
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.4K 3y ago
  - button "More actions"
  - heading "Basic Auth in Rest Assured API Automation Testing Tutorial | Chapter-19 13 minutes, 19 seconds" [level=3]:
    - link "Basic Auth in Rest Assured API Automation Testing Tutorial | Chapter-19 13 minutes, 19 seconds":
      - /url: /watch?v=Q7CV5_y9kEE&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=23&pp=iAQB
      - text: Basic Auth in Rest Assured API Automation Testing Tutorial | Chapter-19
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.9K 3y ago
  - button "More actions"
  - heading "How to Resolve equalTo() from Matchers.equalTo() Import Issue in Rest Assured API Automation Testing 2 minutes, 42 seconds" [level=3]:
    - link "How to Resolve equalTo() from Matchers.equalTo() Import Issue in Rest Assured API Automation Testing 2 minutes, 42 seconds":
      - /url: /watch?v=HAo8VsnnJVA&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=24&pp=iAQB
      - text: How to Resolve equalTo() from Matchers.equalTo() Import Issue in Rest Assured API Automation Testing
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 1.2K 3y ago
  - button "More actions"
  - heading "How to Resolve SLF4J Error in Maven Project | failed to load class org.slf4j.impl.staticloggerbinder 3 minutes, 40 seconds" [level=3]:
    - link "How to Resolve SLF4J Error in Maven Project | failed to load class org.slf4j.impl.staticloggerbinder 3 minutes, 40 seconds":
      - /url: /watch?v=FtdvhPEVhuE&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=25&pp=iAQB
      - text: How to Resolve SLF4J Error in Maven Project | failed to load class org.slf4j.impl.staticloggerbinder
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 29K 3y ago
  - button "More actions"
  - heading "RoadMap To Learn API Testing 8 minutes, 55 seconds" [level=3]:
    - link "RoadMap To Learn API Testing 8 minutes, 55 seconds":
      - /url: /watch?v=ABqR45MLw5c&list=PLUeDIlio4THGL7lQXQwxsV9re_i0U2b0Q&index=26&pp=iAQB0gcJCbIIAYcqIYzv
      - text: RoadMap To Learn API Testing
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.9K 3y ago
  - button "More actions"
```

# Test source

```ts
  1  | // Import Playwright module
  2  | import {test, expect} from '@playwright/test'
  3  | 
  4  | import path from 'path';
  5  | import {readExcelFile} from '../../src/utils/ExcelHelper';
  6  | 
  7  | const filePath = path.join(__dirname, '../../test-data/qa/TestData.xlsx');
  8  | const records = readExcelFile(filePath);
  9  | 
  10 | 
  11 | 
  12 | for (const record of records) {
  13 |      test(`Data Driven Testing using CSV file in Playwright: ${record.Skill2}`, async({page})=>{
  14 |     // Go to URL
  15 |         await page.goto('https://search.brave.com/');
  16 | 
  17 |     //Search with Keywords
  18 |         await page.locator('[data-testid="searchbox"]').fill(record.Skill2);  // in this line we are locating where is search and entering input into it using fill()
  19 |         await page.locator('[data-testid="searchbox"]').press('Enter');    //this ine is to press enter button in keyboard press('enter')
  20 | 
  21 |     //Click on playlist
  22 |         await page.getByRole('link', { name: record.Skill2 }).first().click();
  23 | 
  24 |     //validate web page title
> 25 |         await expect(page).toHaveTitle(record.Skill2+ '✅ - YouTube');
     |                            ^ Error: expect(page).toHaveTitle(expected) failed
  26 | })
  27 | }
```