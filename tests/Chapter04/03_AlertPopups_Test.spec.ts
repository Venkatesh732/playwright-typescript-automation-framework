// Import Playwright module
import {test, expect} from '@playwright/test'

//write a test
test("Handling Alert Popups in Playwright", async({page})=>{
    // Go to URL
    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

    page.once('dialog', dialog =>{    //this method is used to display the pop and to perform actions inside it
        dialog.accept();           // it is to press ok in alert popup
        console.log(`Alert message is:${dialog.message()}`);  // this line is will read the message in popup and displays it
        console.log(`dialog type is:${dialog.type()}`);  // to identify the type of dialog

    })

    await page.getByText('See an example alert',{exact:true}).click();

})

//write a test
test("Handling Popups in Playwright", async({page})=>{
    // Go to URL
    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

    page.once('dialog', dialog =>{    //this method is used to display the pop and to perform actions inside it
        //dialog.accept();           // it is to press ok in popup
        dialog.dismiss();          // it is used to press cancel in popup
        console.log(`Alert message is:${dialog.message()}`);  // this line is will read the message in popup and displays it
        console.log(`dialog type is:${dialog.type()}`);  // to identify the type of dialog

    })

    await page.getByText('See a sample confirm',{exact:true}).click();

})


test("Handling Prompt Popups in Playwright", async({page})=>{
    // Go to URL
    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

    page.once('dialog', async(dialog) =>{    //this method is used to display the pop and to perform actions inside it
        console.log(`Alert message is:${dialog.message()}`);  // this line is will read the message in popup and displays it
        await dialog.accept('Playwright');   // this line will add playwright in text box and press ok
        console.log(`dialog type is:${dialog.type()}`);  // to identify the type of dialog
    })

    await page.getByText('See a sample prompt',{exact:true}).click();

})