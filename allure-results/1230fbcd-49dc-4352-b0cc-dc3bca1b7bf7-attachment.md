# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter05\04_DataDrivenTestingUsingEXCEL.spec.ts >> Data Driven Testing using EXCEL file in Playwright: JavaScript by Testers Talk
- Location: tests\Chapter05\04_DataDrivenTestingUsingEXCEL.spec.ts:13:6

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "JavaScript by Testers Talk ✅ - YouTube"
Received: "JavaScript by Testers Talk☑️ - YouTube"

Call log:
  - Expect "toHaveTitle" with timeout 60000ms
    4 × locator resolved to <html class="" lang="en-us">…</html>
      - unexpected value "Brave Search"
    - waiting for "https://www.youtube.com/playlist?list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB" navigation to finish...
    - navigated to "https://www.youtube.com/playlist?list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB"
    - locator resolved to <html lang="en" typography="" system-icons="" darker-dark-theme="" color-version="v2_0" typography-spacing="" darker-dark-theme-deprecate="">…</html>
    - unexpected value ""
    7 × locator resolved to <html lang="en" typography="" system-icons="" darker-dark-theme="" color-version="v2_0" typography-spacing="" darker-dark-theme-deprecate="">…</html>
      - unexpected value "JavaScript by Testers Talk☑️ - YouTube"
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
    - /url: https://accounts.google.com/ServiceLogin?service=youtube&uilel=3&passive=true&continue=https%3A%2F%2Fwww.youtube.com%2Fsignin%3Faction_handle_signin%3Dtrue%26app%3Ddesktop%26hl%3Den%26next%3Dhttps%253A%252F%252Fwww.youtube.com%252Fplaylist%253Flist%253DPLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&hl=en&ec=65620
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
    - /url: https://accounts.google.com/ServiceLogin?service=youtube&uilel=3&passive=true&continue=https%3A%2F%2Fwww.youtube.com%2Fsignin%3Faction_handle_signin%3Dtrue%26app%3Ddesktop%26hl%3Den%26next%3Dhttps%253A%252F%252Fwww.youtube.com%252Fplaylist%253Flist%253DPLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&hl=en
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
  - heading "JavaScript by Testers Talk☑️" [level=1]
  - group:
    - button "by Testers Talk":
      - link "by Testers Talk":
        - /url: /@testerstalk
  - group: Playlist 38 videos 8,458 views
  - text: "JavaScript by Testers Talk #javascript #javascript_tutorial #javascriptinterview #programming #software #computer"
  - link "Play all":
    - /url: /watch?v=ACUMZ3OkExQ&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&pp=iAQB
  - button "Save playlist"
  - button "Share"
  - button "More actions"
  - heading "JavaScript Tutorial Full Course | JavaScript Tutorial For Beginners 4 hours, 30 minutes" [level=3]:
    - link "JavaScript Tutorial Full Course | JavaScript Tutorial For Beginners 4 hours, 30 minutes":
      - /url: /watch?v=ACUMZ3OkExQ&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=1&pp=iAQB
      - text: JavaScript Tutorial Full Course | JavaScript Tutorial For Beginners
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 14K 3y ago
  - button "More actions"
  - heading "JavaScript Tutorial For Beginners Chapter01 1 hour, 4 minutes" [level=3]:
    - link "JavaScript Tutorial For Beginners Chapter01 1 hour, 4 minutes":
      - /url: /watch?v=X46I88W6uIE&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=2&pp=iAQB
      - text: JavaScript Tutorial For Beginners Chapter01
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 1.8K 3y ago
  - button "More actions"
  - heading "JavaScript Tutorial For Beginners Chapter02 40 minutes" [level=3]:
    - link "JavaScript Tutorial For Beginners Chapter02 40 minutes":
      - /url: /watch?v=F53-G9XkZ0E&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=3&pp=iAQB0gcJCeAIAYcqIYzv
      - text: JavaScript Tutorial For Beginners Chapter02
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 1.7K 3y ago
  - button "More actions"
  - heading "JavaScript Tutorial For Beginners Chapter03 59 minutes" [level=3]:
    - link "JavaScript Tutorial For Beginners Chapter03 59 minutes":
      - /url: /watch?v=PneUCE97lQ8&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=4&pp=iAQB
      - text: JavaScript Tutorial For Beginners Chapter03
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 702 3y ago
  - button "More actions"
  - heading "JavaScript Tutorial For Beginners Chapter04 50 minutes" [level=3]:
    - link "JavaScript Tutorial For Beginners Chapter04 50 minutes":
      - /url: /watch?v=HgoNPWMr3mU&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=5&pp=iAQB0gcJCeAIAYcqIYzv
      - text: JavaScript Tutorial For Beginners Chapter04
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 544 3y ago
  - button "More actions"
  - heading "JavaScript Tutorial For Beginners Chapter05 55 minutes" [level=3]:
    - link "JavaScript Tutorial For Beginners Chapter05 55 minutes":
      - /url: /watch?v=lWDC8VF3PtM&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=6&pp=iAQB0gcJCeAIAYcqIYzv
      - text: JavaScript Tutorial For Beginners Chapter05
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 344 3y ago
  - button "More actions"
  - 'heading "JavaScript #1 Chapter01 Overview 3 minutes, 8 seconds" [level=3]':
    - 'link "JavaScript #1 Chapter01 Overview 3 minutes, 8 seconds"':
      - /url: /watch?v=4LgE1uhhJ3U&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=7&pp=iAQB
      - text: "JavaScript #1 Chapter01 Overview"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 352 3y ago
  - button "More actions"
  - 'heading "JavaScript #2 What is JavaScript? | HTML Vs JavaScript Vs CSS 3 minutes, 12 seconds" [level=3]':
    - 'link "JavaScript #2 What is JavaScript? | HTML Vs JavaScript Vs CSS 3 minutes, 12 seconds"':
      - /url: /watch?v=s50YyoEH1Og&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=8&pp=iAQB
      - text: "JavaScript #2 What is JavaScript? | HTML Vs JavaScript Vs CSS"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 682 3y ago
  - button "More actions"
  - 'heading "JavaScript #3 Download & Install NodeJS and Visual Studio Code 4 minutes, 3 seconds" [level=3]':
    - 'link "JavaScript #3 Download & Install NodeJS and Visual Studio Code 4 minutes, 3 seconds"':
      - /url: /watch?v=LEtYn8GGFac&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=9&pp=iAQB
      - text: "JavaScript #3 Download & Install NodeJS and Visual Studio Code"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 650 3y ago
  - button "More actions"
  - 'heading "JavaScript #4 JavaScript Examples with Browsers Chrome Edge Firefox 3 minutes, 56 seconds" [level=3]':
    - 'link "JavaScript #4 JavaScript Examples with Browsers Chrome Edge Firefox 3 minutes, 56 seconds"':
      - /url: /watch?v=HrNywkSuhoM&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=10&pp=iAQB
      - text: "JavaScript #4 JavaScript Examples with Browsers Chrome Edge Firefox"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 258 3y ago
  - button "More actions"
  - 'heading "JavaScript #5 Variables with Examples 12 minutes, 49 seconds" [level=3]':
    - 'link "JavaScript #5 Variables with Examples 12 minutes, 49 seconds"':
      - /url: /watch?v=-Cq9hGVmWD0&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=11&pp=iAQB
      - text: "JavaScript #5 Variables with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 366 3y ago
  - button "More actions"
  - 'heading "JavaScript #6 Reserved Keywords and Variable Mutability with Examples 4 minutes, 42 seconds" [level=3]':
    - 'link "JavaScript #6 Reserved Keywords and Variable Mutability with Examples 4 minutes, 42 seconds"':
      - /url: /watch?v=hJQoakNxBtA&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=12&pp=iAQB
      - text: "JavaScript #6 Reserved Keywords and Variable Mutability with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 180 3y ago
  - button "More actions"
  - 'heading "JavaScript #7 Strings Properties and Methods with Examples 19 minutes" [level=3]':
    - 'link "JavaScript #7 Strings Properties and Methods with Examples 19 minutes"':
      - /url: /watch?v=enXeI7mNC-c&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=13&pp=iAQB
      - text: "JavaScript #7 Strings Properties and Methods with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 217 3y ago
  - button "More actions"
  - 'heading "JavaScript #8 Numbers and Booleans with Examples 12 minutes, 18 seconds" [level=3]':
    - 'link "JavaScript #8 Numbers and Booleans with Examples 12 minutes, 18 seconds"':
      - /url: /watch?v=-ucoT16jU5Y&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=14&pp=iAQB
      - text: "JavaScript #8 Numbers and Booleans with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 129 3y ago
  - button "More actions"
  - 'heading "JavaScript #9 Chapter02 Overview 2 minutes, 39 seconds" [level=3]':
    - 'link "JavaScript #9 Chapter02 Overview 2 minutes, 39 seconds"':
      - /url: /watch?v=2oq-4VdDJqY&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=15&pp=iAQB
      - text: "JavaScript #9 Chapter02 Overview"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 102 3y ago
  - button "More actions"
  - 'heading "JavaScript #10 Objects with Examples 10 minutes, 29 seconds" [level=3]':
    - 'link "JavaScript #10 Objects with Examples 10 minutes, 29 seconds"':
      - /url: /watch?v=fNPFawjDX6o&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=16&pp=iAQB0gcJCeAIAYcqIYzv
      - text: "JavaScript #10 Objects with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 238 3y ago
  - button "More actions"
  - 'heading "JavaScript #11 Arrays with Examples 11 minutes, 7 seconds" [level=3]':
    - 'link "JavaScript #11 Arrays with Examples 11 minutes, 7 seconds"':
      - /url: /watch?v=3PHzgPZa1PE&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=17&pp=iAQB
      - text: "JavaScript #11 Arrays with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 281 3y ago
  - button "More actions"
  - 'heading "JavaScript #12 Comments and Prettier Code Formatter 6 minutes, 2 seconds" [level=3]':
    - 'link "JavaScript #12 Comments and Prettier Code Formatter 6 minutes, 2 seconds"':
      - /url: /watch?v=f8wR6k3YML0&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=18&pp=iAQB
      - text: "JavaScript #12 Comments and Prettier Code Formatter"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 202 3y ago
  - button "More actions"
  - 'heading "JavaScript #13 Regular Expressions with Examples 8 minutes, 56 seconds" [level=3]':
    - 'link "JavaScript #13 Regular Expressions with Examples 8 minutes, 56 seconds"':
      - /url: /watch?v=YE5ONLW5I28&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=19&pp=iAQB
      - text: "JavaScript #13 Regular Expressions with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 249 3y ago
  - button "More actions"
  - 'heading "JavaScript #14 Chapter03 Overview 1 minute, 26 seconds" [level=3]':
    - 'link "JavaScript #14 Chapter03 Overview 1 minute, 26 seconds"':
      - /url: /watch?v=hx5dcDzzD5w&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=20&pp=iAQB
      - text: "JavaScript #14 Chapter03 Overview"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 68 3y ago
  - button "More actions"
  - 'heading "JavaScript #15 Arithmatic Increment & Decrement Operators with Examples 14 minutes, 13 seconds" [level=3]':
    - 'link "JavaScript #15 Arithmatic Increment & Decrement Operators with Examples 14 minutes, 13 seconds"':
      - /url: /watch?v=A4LAtbGVoLw&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=21&pp=iAQB
      - text: "JavaScript #15 Arithmatic Increment & Decrement Operators with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 204 3y ago
  - button "More actions"
  - 'heading "JavaScript #16 Logical Operators with Examples 10 minutes, 26 seconds" [level=3]':
    - 'link "JavaScript #16 Logical Operators with Examples 10 minutes, 26 seconds"':
      - /url: /watch?v=2Ns8EYziWns&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=22&pp=iAQB
      - text: "JavaScript #16 Logical Operators with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 84 2y ago
  - button "More actions"
  - 'heading "JavaScript #17 If, If Else, If Else If with Examples 8 minutes, 1 second" [level=3]':
    - 'link "JavaScript #17 If, If Else, If Else If with Examples 8 minutes, 1 second"':
      - /url: /watch?v=CWYoskqH-Dw&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=23&pp=iAQB
      - text: "JavaScript #17 If, If Else, If Else If with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 108 2y ago
  - button "More actions"
  - 'heading "JavaScript #18 Switch Statement with Examples in JavaScript 6 minutes, 56 seconds" [level=3]':
    - 'link "JavaScript #18 Switch Statement with Examples in JavaScript 6 minutes, 56 seconds"':
      - /url: /watch?v=X-GXNSwnz4c&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=24&pp=iAQB
      - text: "JavaScript #18 Switch Statement with Examples in JavaScript"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 51 2y ago
  - button "More actions"
  - 'heading "JavaScript #19 Ternary Operator & One Line if Statement & Examples 6 minutes, 45 seconds" [level=3]':
    - 'link "JavaScript #19 Ternary Operator & One Line if Statement & Examples 6 minutes, 45 seconds"':
      - /url: /watch?v=nTUYH3ty6LQ&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=25&pp=iAQB
      - text: "JavaScript #19 Ternary Operator & One Line if Statement & Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 144 2y ago
  - button "More actions"
  - 'heading "JavaScript #20 TypeOf Operator with Examples 10 minutes, 27 seconds" [level=3]':
    - 'link "JavaScript #20 TypeOf Operator with Examples 10 minutes, 27 seconds"':
      - /url: /watch?v=UcQArHb0sRg&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=26&pp=iAQB
      - text: "JavaScript #20 TypeOf Operator with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 149 2y ago
  - button "More actions"
  - 'heading "JavaScript #21 Chapter04 Overview 1 minute, 44 seconds" [level=3]':
    - 'link "JavaScript #21 Chapter04 Overview 1 minute, 44 seconds"':
      - /url: /watch?v=nzLPol3zp3Y&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=27&pp=iAQB
      - text: "JavaScript #21 Chapter04 Overview"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 56 2y ago
  - button "More actions"
  - 'heading "JavaScript #22 For Loops with Examples 9 minutes, 58 seconds" [level=3]':
    - 'link "JavaScript #22 For Loops with Examples 9 minutes, 58 seconds"':
      - /url: /watch?v=cCZWfW2i14U&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=28&pp=iAQB
      - text: "JavaScript #22 For Loops with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 93 2y ago
  - button "More actions"
  - 'heading "JavaScript #23 Set with Examples 13 minutes, 58 seconds" [level=3]':
    - 'link "JavaScript #23 Set with Examples 13 minutes, 58 seconds"':
      - /url: /watch?v=rba_UkeoEzA&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=29&pp=iAQB
      - text: "JavaScript #23 Set with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 208 2y ago
  - button "More actions"
  - 'heading "JavaScript #24 Map with Examples 18 minutes" [level=3]':
    - 'link "JavaScript #24 Map with Examples 18 minutes"':
      - /url: /watch?v=Ww_bVmMmV08&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=30&pp=iAQB
      - text: "JavaScript #24 Map with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 110 2y ago
  - button "More actions"
  - 'heading "JavaScript #25 While Loop & Do While Loop with Examples 5 minutes, 9 seconds" [level=3]':
    - 'link "JavaScript #25 While Loop & Do While Loop with Examples 5 minutes, 9 seconds"':
      - /url: /watch?v=lBpDXdz4sDo&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=31&pp=iAQB
      - text: "JavaScript #25 While Loop & Do While Loop with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 78 2y ago
  - button "More actions"
  - 'heading "JavaScript #26 Chapter05 Overview 1 minute, 20 seconds" [level=3]':
    - 'link "JavaScript #26 Chapter05 Overview 1 minute, 20 seconds"':
      - /url: /watch?v=OJZ8FAl_1j8&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=32&pp=iAQB
      - text: "JavaScript #26 Chapter05 Overview"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 62 2y ago
  - button "More actions"
  - 'heading "JavaScript #27 Functions with Examples 23 minutes" [level=3]':
    - 'link "JavaScript #27 Functions with Examples 23 minutes"':
      - /url: /watch?v=1vgVNR-Rfbc&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=33&pp=iAQB
      - text: "JavaScript #27 Functions with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 246 2y ago
  - button "More actions"
  - 'heading "JavaScript #28 References, Objects & Functions with Examples 6 minutes, 39 seconds" [level=3]':
    - 'link "JavaScript #28 References, Objects & Functions with Examples 6 minutes, 39 seconds"':
      - /url: /watch?v=LqaM6R6y7v8&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=34&pp=iAQB
      - text: "JavaScript #28 References, Objects & Functions with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 105 2y ago
  - button "More actions"
  - 'heading "JavaScript #29 Classes and Objects with Examples 6 minutes, 50 seconds" [level=3]':
    - 'link "JavaScript #29 Classes and Objects with Examples 6 minutes, 50 seconds"':
      - /url: /watch?v=_gVQQqrvJn4&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=35&pp=iAQB
      - text: "JavaScript #29 Classes and Objects with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 99 2y ago
  - button "More actions"
  - 'heading "JavaScript #30 Constructors, Classes & Objects with Examples 8 minutes, 50 seconds" [level=3]':
    - 'link "JavaScript #30 Constructors, Classes & Objects with Examples 8 minutes, 50 seconds"':
      - /url: /watch?v=ix61UCO2YxU&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=36&pp=iAQB
      - text: "JavaScript #30 Constructors, Classes & Objects with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 184 2y ago
  - button "More actions"
  - 'heading "JavaScript #31 Inheritance with Examples 7 minutes, 29 seconds" [level=3]':
    - 'link "JavaScript #31 Inheritance with Examples 7 minutes, 29 seconds"':
      - /url: /watch?v=QTuIaCIDhyg&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=37&pp=iAQB
      - text: "JavaScript #31 Inheritance with Examples"
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 326 2y ago
  - button "More actions"
  - heading "JavaScript Full Course Overview 35 seconds" [level=3]:
    - link "JavaScript Full Course Overview 35 seconds":
      - /url: /watch?v=NWxLpeWovF0&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&index=38&pp=iAQB
      - text: JavaScript Full Course Overview
  - group:
    - link "Testers Talk":
      - /url: /@testerstalk
  - group: 347 2y ago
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
  13 |      test(`Data Driven Testing using EXCEL file in Playwright: ${record.Skill1}`, async({page})=>{
  14 |     // Go to URL
  15 |         await page.goto('https://search.brave.com/');
  16 | 
  17 |     //Search with Keywords
  18 |         await page.locator('[data-testid="searchbox"]').fill(record.Skill1);  // in this line we are locating where is search and entering input into it using fill()
  19 |         await page.locator('[data-testid="searchbox"]').press('Enter');    //this ine is to press enter button in keyboard press('enter')
  20 | 
  21 |     //Click on playlist
  22 |         await page.getByRole('link', { name: record.Skill1 }).first().click();
  23 | 
  24 |     //validate web page title
> 25 |         await expect(page).toHaveTitle(record.Skill1+ ' ✅ - YouTube');
     |                            ^ Error: expect(page).toHaveTitle(expected) failed
  26 | })
  27 | }
```