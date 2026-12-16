// Import Playwright module
//import {test, expect} from '@playwright/test';
// import { HomePage } from '../../src/pages/HomePage';
// import { ResultPage } from '../../src/pages/ResultPage';
// import { PlaylistPage } from '../../src/pages/PlaylistPage';
import {test} from '../../src/fixture/TestFixture';  // imported all pages and created objects for pages and then imported TestFixture 


test('Optimized POM in Playwright', async({page, homePage, resultPage, playlistPage})=>{

    console.log('Test execution starts here...');

    // create object of homepage
    //const homePage = new HomePage(page);
    await homePage.goToURL();
    await homePage.searchWithKeywords(`${process.env.SEARCH_KEYWORDS}`);

    //create object of resultpage
   // const resultPage = new ResultPage(page);
    await resultPage.clickOnPlaylist(`${process.env.SEARCH_KEYWORDS}`);

    //create object of playlistpage
    //const playlistPage = new PlaylistPage(page);
    await playlistPage.validatePageTitle(`${process.env.SEARCH_KEYWORDS}`+' ✅ - YouTube');
});
