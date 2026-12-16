# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter05\08_RunTestBasedOnENV.spec.ts >> Run Test Based on ENV in Playwright
- Location: tests\Chapter05\08_RunTestBasedOnENV.spec.ts:9:1

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "API Testing by Testers Talk ✅ - YouTube"
Received: "Playwright API Testing by Testers Talk☑️ - YouTube"

Call log:
  - Expect "toHaveTitle" with timeout 60000ms
    6 × locator resolved to <html class="" lang="en-us">…</html>
      - unexpected value "Brave Search"
    2 × locator resolved to <html lang="en" typography="" system-icons="" darker-dark-theme="" color-version="v2_0" typography-spacing="" darker-dark-theme-deprecate="">…</html>
      - unexpected value ""
    10 × locator resolved to <html lang="en" typography="" system-icons="" darker-dark-theme="" color-version="v2_0" typography-spacing="" darker-dark-theme-deprecate="">…</html>
       - unexpected value "Playwright API Testing by Testers Talk☑️ - YouTube"
  - Target page, context or browser has been closed

```

```yaml
- banner:
  - button "Guide" [pressed]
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
    - /url: https://accounts.google.com/ServiceLogin?service=youtube&uilel=3&passive=true&continue=https%3A%2F%2Fwww.youtube.com%2Fsignin%3Faction_handle_signin%3Dtrue%26app%3Ddesktop%26hl%3Den%26next%3Dhttps%253A%252F%252Fwww.youtube.com%252Fplaylist%253Flist%253DPLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&hl=en&ec=65620
- navigation:
  - link "Home":
    - /url: /
    - link "Home"
  - link "Shorts":
    - link "Shorts"
  - link "Subscriptions":
    - /url: /feed/subscriptions
    - link "Subscriptions"
  - link "You":
    - /url: /feed/you
    - link "You"
  - link "History":
    - /url: /feed/history
    - link "History"
  - text: Sign in to like videos, comment, and subscribe.
  - link "Sign in":
    - /url: https://accounts.google.com/ServiceLogin?service=youtube&uilel=3&passive=true&continue=https%3A%2F%2Fwww.youtube.com%2Fsignin%3Faction_handle_signin%3Dtrue%26app%3Ddesktop%26hl%3Den%26next%3Dhttps%253A%252F%252Fwww.youtube.com%252Fplaylist%253Flist%253DPLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&hl=en
  - heading "Explore" [level=3]
  - link "Music":
    - /url: /channel/UC-9-kyTW8ZkZNDHQJ6FgpwQ
    - link "Music"
  - link "Movies & TV":
    - /url: /feed/storefront?bp=ogUCKAU%3D
    - link "Movies & TV"
  - link "Live":
    - /url: /channel/UC4R8DWoMoI7CAwX8_LjQHig
    - link "Live"
  - button "Show more":
    - link "Show more":
      - link "Show more"
  - heading "More from YouTube" [level=3]
  - link "Try Premium for $0":
    - /url: /premium
    - link "Try Premium for $0"
  - link "YouTube Music":
    - /url: https://music.youtube.com/
    - link "YouTube Music"
  - link "YouTube Kids":
    - /url: https://www.youtubekids.com/?source=youtube_web
    - link "YouTube Kids"
  - link "YouTube Labs":
    - /url: /labs
    - link "YouTube Labs"
  - link "Report history":
    - /url: /reporthistory
    - link "Report history"
  - link "About":
    - /url: https://www.youtube.com/about/
  - link "Press":
    - /url: https://www.youtube.com/about/press/
  - link "Copyright":
    - /url: https://www.youtube.com/about/copyright/
  - link "Contact us":
    - /url: /t/contact_us/
  - link "Creators":
    - /url: https://www.youtube.com/creators/
  - link "Advertise":
    - /url: https://www.youtube.com/ads/
  - link "Developers":
    - /url: https://developers.google.com/youtube
  - link "Terms":
    - /url: /t/terms
  - link "Privacy":
    - /url: /t/privacy
  - link "Policy & Safety":
    - /url: https://www.youtube.com/about/policies/
  - link "How YouTube works":
    - /url: https://www.youtube.com/howyoutubeworks?utm_campaign=ytgen&utm_source=ythp&utm_medium=LeftNav&utm_content=txt&u=https%3A%2F%2Fwww.youtube.com%2Fhowyoutubeworks%3Futm_source%3Dythp%26utm_medium%3DLeftNav%26utm_campaign%3Dytgen
  - link "Test new features":
    - /url: /new
  - text: © 2026 Google LLC
- main:
  - img "Play all"
  - button "Play all"
  - heading "Playwright API Testing by Testers Talk☑️" [level=1]
  - group:
    - button "by Testers Talk":
      - link "by Testers Talk":
        - /url: /@testerstalk
  - group: Playlist 24 videos 19,699 views
  - text: "Playwright API Testing by Testers Talk Playwright API Testing #playwright #playwrightautomation #playwrighttutorial"
  - button "Description. Playwright API Testing by Testers Talk Playwright API Testin...tap for more.": ...more
  - link "Play all":
    - /url: /watch?v=lM-lqPun9P8&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&pp=iAQB
  - button "Save playlist"
  - button "Share"
  - button "More actions"
  - heading "#2 Playwright API Testing Tutorial Crash Course 2024 1 hour, 59 minutes" [level=3]:
    - link "#2 Playwright API Testing Tutorial Crash Course 2024 1 hour, 59 minutes":
      - /url: /watch?v=lM-lqPun9P8&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=1&pp=iAQB0gcJCeAIAYcqIYzv
      - text: "#2 Playwright API Testing Tutorial Crash Course 2024"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 66K 2y ago
  - button "More actions"
  - heading "#1 Playwright Tutorial Full Course 2026 | Playwright Testing Tutorial 6 hours, 55 minutes" [level=3]:
    - link "#1 Playwright Tutorial Full Course 2026 | Playwright Testing Tutorial 6 hours, 55 minutes":
      - /url: /watch?v=2poXBtifpzA&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=2&pp=iAQB
      - text: "#1 Playwright Tutorial Full Course 2026 | Playwright Testing Tutorial"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 213K 2y ago
  - button "More actions"
  - heading "Testing Microsoft D365 CRM App. with Playwright 13 minutes, 48 seconds" [level=3]:
    - link "Testing Microsoft D365 CRM App. with Playwright 13 minutes, 48 seconds":
      - /url: /watch?v=WwovRRp0f4o&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=3&pp=iAQB
      - text: Testing Microsoft D365 CRM App. with Playwright
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 12K 2y ago
  - button "More actions"
  - heading "#3 Playwright with Azure DevOps Pipeline Tutorial Complete Guide 52 minutes" [level=3]:
    - link "#3 Playwright with Azure DevOps Pipeline Tutorial Complete Guide 52 minutes":
      - /url: /watch?v=Exx2M5Pz06g&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=4&pp=iAQB0gcJCeAIAYcqIYzv
      - text: "#3 Playwright with Azure DevOps Pipeline Tutorial Complete Guide"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 33K 2y ago
  - button "More actions"
  - 'heading "Playwright API Testing #53 Chapter05 Introduction 2 minutes, 1 second" [level=3]':
    - 'link "Playwright API Testing #53 Chapter05 Introduction 2 minutes, 1 second"':
      - /url: /watch?v=btTuMik9c_c&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=5&pp=iAQB0gcJCeAIAYcqIYzv
      - text: "Playwright API Testing #53 Chapter05 Introduction"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 1.5K 2y ago
  - button "More actions"
  - 'heading "Playwright API Testing #54 Setup Playwright API Testing 4 minutes, 21 seconds" [level=3]':
    - 'link "Playwright API Testing #54 Setup Playwright API Testing 4 minutes, 21 seconds"':
      - /url: /watch?v=-hBnQVtfrqk&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=6&pp=iAQB
      - text: "Playwright API Testing #54 Setup Playwright API Testing"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.8K 2y ago
  - button "More actions"
  - 'heading "Playwright API Testing #55 POST API Request using Static Request Body 9 minutes, 9 seconds" [level=3]':
    - 'link "Playwright API Testing #55 POST API Request using Static Request Body 9 minutes, 9 seconds"':
      - /url: /watch?v=yfQXwALSWxQ&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=7&pp=iAQB
      - text: "Playwright API Testing #55 POST API Request using Static Request Body"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 3.1K 2y ago
  - button "More actions"
  - 'heading "Playwright API Testing #56 Assertion | Validate Status Code | JSON API Response 10 minutes, 11 seconds" [level=3]':
    - 'link "Playwright API Testing #56 Assertion | Validate Status Code | JSON API Response 10 minutes, 11 seconds"':
      - /url: /watch?v=b_z5o9Easg8&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=8&pp=iAQB
      - text: "Playwright API Testing #56 Assertion | Validate Status Code | JSON API Response"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.6K 2y ago
  - button "More actions"
  - 'heading "Playwright API Testing #57 POST API Request using Static JSON File 5 minutes, 42 seconds" [level=3]':
    - 'link "Playwright API Testing #57 POST API Request using Static JSON File 5 minutes, 42 seconds"':
      - /url: /watch?v=GRSTmxTrPSk&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=9&pp=iAQB
      - text: "Playwright API Testing #57 POST API Request using Static JSON File"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.4K 2y ago
  - button "More actions"
  - 'heading "Playwright API Testing #58 POST API Request using Dynamic Request Body 11 minutes, 39 seconds" [level=3]':
    - 'link "Playwright API Testing #58 POST API Request using Dynamic Request Body 11 minutes, 39 seconds"':
      - /url: /watch?v=XdeuRTUrdbU&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=10&pp=iAQB
      - text: "Playwright API Testing #58 POST API Request using Dynamic Request Body"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2K 2y ago
  - button "More actions"
  - 'heading "Playwright API Testing #59 POST API Request using Dynamic JSON File 12 minutes, 34 seconds" [level=3]':
    - 'link "Playwright API Testing #59 POST API Request using Dynamic JSON File 12 minutes, 34 seconds"':
      - /url: /watch?v=QG9Lk95a5Yw&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=11&pp=iAQB
      - text: "Playwright API Testing #59 POST API Request using Dynamic JSON File"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.2K 2y ago
  - button "More actions"
  - 'heading "Playwright API Testing #60 GET API Request in Playwright 8 minutes, 45 seconds" [level=3]':
    - 'link "Playwright API Testing #60 GET API Request in Playwright 8 minutes, 45 seconds"':
      - /url: /watch?v=R1dOOKXp5x8&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=12&pp=iAQB0gcJCeAIAYcqIYzv
      - text: "Playwright API Testing #60 GET API Request in Playwright"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.3K 2y ago
  - button "More actions"
  - 'heading "Playwright API Testing #61 Query Parameters in Playwright 7 minutes, 28 seconds" [level=3]':
    - 'link "Playwright API Testing #61 Query Parameters in Playwright 7 minutes, 28 seconds"':
      - /url: /watch?v=cJ6pTKk0Zc8&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=13&pp=iAQB
      - text: "Playwright API Testing #61 Query Parameters in Playwright"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.2K 2y ago
  - button "More actions"
  - 'heading "Playwright API Testing #62 PUT API Request | API Chaining 18 minutes" [level=3]':
    - 'link "Playwright API Testing #62 PUT API Request | API Chaining 18 minutes"':
      - /url: /watch?v=E8XYmzgqPpU&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=14&pp=iAQB
      - text: "Playwright API Testing #62 PUT API Request | API Chaining"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 906 2y ago
  - button "More actions"
  - 'heading "Playwright API Testing #63 PATCH API Request in Playwright 9 minutes, 12 seconds" [level=3]':
    - 'link "Playwright API Testing #63 PATCH API Request in Playwright 9 minutes, 12 seconds"':
      - /url: /watch?v=3VFgU2i2_t0&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=15&pp=iAQB
      - text: "Playwright API Testing #63 PATCH API Request in Playwright"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 527 2y ago
  - button "More actions"
  - 'heading "Playwright API Testing #64 DELETE API Request in Playwright 9 minutes, 6 seconds" [level=3]':
    - 'link "Playwright API Testing #64 DELETE API Request in Playwright 9 minutes, 6 seconds"':
      - /url: /watch?v=0IsHFiELmV8&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=16&pp=iAQB
      - text: "Playwright API Testing #64 DELETE API Request in Playwright"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 713 2y ago
  - button "More actions"
  - 'heading "Playwright #65 Allure Report with Playwright | Screenshot | Videos | Traces 11 minutes, 26 seconds" [level=3]':
    - 'link "Playwright #65 Allure Report with Playwright | Screenshot | Videos | Traces 11 minutes, 26 seconds"':
      - /url: /watch?v=TY1ANl0mzPg&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=17&pp=iAQB
      - text: "Playwright #65 Allure Report with Playwright | Screenshot | Videos | Traces"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 4K 2y ago
  - button "More actions"
  - heading "#66 Create Repository in Azure DevOps 6 minutes, 59 seconds" [level=3]:
    - link "#66 Create Repository in Azure DevOps 6 minutes, 59 seconds":
      - /url: /watch?v=5XdGybA392I&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=18&pp=iAQB
      - text: "#66 Create Repository in Azure DevOps"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 1.4K 2y ago
  - button "More actions"
  - heading "#67 Create Pipeline in Azure DevOps 12 minutes, 10 seconds" [level=3]:
    - link "#67 Create Pipeline in Azure DevOps 12 minutes, 10 seconds":
      - /url: /watch?v=CZgAvpF3_fI&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=19&pp=iAQB
      - text: "#67 Create Pipeline in Azure DevOps"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 1.3K 2y ago
  - button "More actions"
  - heading "#68 Publish Pipeline Artifacts in Azure DevOps 7 minutes, 19 seconds" [level=3]:
    - link "#68 Publish Pipeline Artifacts in Azure DevOps 7 minutes, 19 seconds":
      - /url: /watch?v=zc5I4tbsaPo&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=20&pp=iAQB
      - text: "#68 Publish Pipeline Artifacts in Azure DevOps"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 1.6K 2y ago
  - button "More actions"
  - heading "#69 Publish Test Results in Azure DevOps Pipeline 6 minutes, 27 seconds" [level=3]:
    - link "#69 Publish Test Results in Azure DevOps Pipeline 6 minutes, 27 seconds":
      - /url: /watch?v=ihmZyYDMaeA&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=21&pp=iAQB
      - text: "#69 Publish Test Results in Azure DevOps Pipeline"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 2.4K 2y ago
  - button "More actions"
  - 'heading "Playwright #70 Create Azure DevOps Pipeline without YAML File 8 minutes, 11 seconds" [level=3]':
    - 'link "Playwright #70 Create Azure DevOps Pipeline without YAML File 8 minutes, 11 seconds"':
      - /url: /watch?v=A10_t3Ht0kg&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=22&pp=iAQB
      - text: "Playwright #70 Create Azure DevOps Pipeline without YAML File"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 1.5K 2y ago
  - button "More actions"
  - 'heading "Playwright #71 Azure DevOps Pipeline - Adding Playwright Report 4 minutes, 55 seconds" [level=3]':
    - 'link "Playwright #71 Azure DevOps Pipeline - Adding Playwright Report 4 minutes, 55 seconds"':
      - /url: /watch?v=Rz9rSn1b73E&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=23&pp=iAQB
      - text: "Playwright #71 Azure DevOps Pipeline - Adding Playwright Report"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 1.6K 2y ago
  - button "More actions"
  - 'heading "Playwright #72 Azure DevOps Pipeline - Publish Test Results 6 minutes, 31 seconds" [level=3]':
    - 'link "Playwright #72 Azure DevOps Pipeline - Publish Test Results 6 minutes, 31 seconds"':
      - /url: /watch?v=g6yczRT_CgM&list=PLUeDIlio4THF3rnYZ63qkbHwMTXiG67vz&index=24&pp=iAQB
      - text: "Playwright #72 Azure DevOps Pipeline - Publish Test Results"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 4.2K 2y ago
  - button "More actions"
```

# Test source

```ts
  1  | import {expect, Locator, Page} from '@playwright/test';
  2  | 
  3  | export class PlaylistPage{
  4  | 
  5  |     readonly page:Page; 
  6  | 
  7  |     constructor(page:Page){
  8  |         this.page = page;
  9  | 
  10 |         //Elements
  11 |     
  12 |     }
  13 | 
  14 |     //Methods
  15 | 
  16 | 
  17 |     async validatePageTitle(title:string){
> 18 |         await expect(this.page).toHaveTitle(title);
     |                                 ^ Error: expect(page).toHaveTitle(expected) failed
  19 |         
  20 |     }
  21 | }
```