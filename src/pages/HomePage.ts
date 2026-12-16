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
        await this.page.goto(`${process.env.BRAVE_URL}`);   //URL taking from .env file
    }

    async searchWithKeywords(keyword:string){
        await this.SearchTextbox.click();
        await this.SearchTextbox.fill(keyword);
        await this.SearchTextbox.press('Enter');
    }
}