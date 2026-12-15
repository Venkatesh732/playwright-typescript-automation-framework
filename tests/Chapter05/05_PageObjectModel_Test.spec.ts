// Import Playwright module
import {test, expect} from '@playwright/test'
import { HomePage } from '../../src/utils/pages/HomePage';
import { ResultPage } from '../../src/utils/pages/ResultPage';
import { PlaylistPage } from '../../src/utils/pages/PlaylistPage';





test('Page Object Model Test in Playwright', async({page})=>{

//await page.setViewportSize({
//  width: 1920,
//  height: 1080,
//})
    console.log('Test execution starts here...');
    // create object of homepage

    const homePage = new HomePage(page);
    await homePage.goToURL();
    await homePage.searchWithKeywords(`${process.env.SEARCH_KEYWORDS}`);

    //create object of resultpage

    const resultPage = new ResultPage(page);
    await resultPage.clickOnPlaylist(`${process.env.SEARCH_KEYWORDS}`);

    //create object of playlistpage
    const playlistPage = new PlaylistPage(page);
    await playlistPage.validatePageTitle(`${process.env.SEARCH_KEYWORDS}`+' ✅ - YouTube');
});
