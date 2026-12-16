import {Locator, Page} from '@playwright/test';

export class HomePage{

    readonly page:Page; 

    readonly SearchTextbox : Locator;   // SearchTextbox contains the locator element value [data-testid="searchbox"]

    constructor(page:Page){
        this.page = page;

        //Elements
        this.SearchTextbox = page.locator('[data-testid="searchbox"]');
    }

    //Methods

    async goToURL(){
         if (process.env.TEST_EXECUTION_ENV == 'qa') {
            await this.page.goto(`${process.env.BRAVE_URL}`);  // url taking from env file
            console.log(`Tests are running in ${process.env.TEST_EXECUTION_ENV} env.`)
        } else if (process.env.TEST_EXECUTION_ENV == 'dev') {
            await this.page.goto(`${process.env.BRAVE_URL}`);
            console.log(`Tests are running in ${process.env.TEST_EXECUTION_ENV} env.`)
        }
    }

    async searchWithKeywords(keyword:string){
        await this.SearchTextbox.click();
        await this.SearchTextbox.fill(keyword);
        await this.SearchTextbox.press('Enter');
    }
}