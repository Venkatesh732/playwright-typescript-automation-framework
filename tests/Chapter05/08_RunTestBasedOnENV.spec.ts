// Import Playwright module
//import {test, expect} from '@playwright/test';
// import { HomePage } from '../../src/pages/HomePage';
// import { ResultPage } from '../../src/pages/ResultPage';
// import { PlaylistPage } from '../../src/pages/PlaylistPage';
import {test} from '../../src/fixture/TestFixture';  // imported all pages and created objects for pages and then imported TestFixture 


test('Run Test Based on ENV in Playwright', async({page, homePage, resultPage, playlistPage, testData})=>{

    console.log('Test execution starts here...');

    // create object of homepage
    //const homePage = new HomePage(page);
    await homePage.goToURL();
    await homePage.searchWithKeywords(String(testData.Module1TestData?.Skill1));

    //create object of resultpage
   // const resultPage = new ResultPage(page);
    await resultPage.clickOnPlaylist(String(testData.Module1TestData?.Skill1));

    //create object of playlistpage
    //const playlistPage = new PlaylistPage(page);
    await playlistPage.validatePageTitle(String(testData.Module1TestData?.Skill1)+' ✅ - YouTube');

    console.log(`Skill:${String(testData.Module1TestData?.Skill1)}`);
    console.log(`Skill:${String(testData.Module1TestData?.Skill2)}`);
    console.log(`Skill:${String(testData.Module1TestData?.Skill3)}`);
});
