import {test, expect} from '@playwright/test'

//write a test
test("Handling IFrames, Drag and Drop Element in Playwright", async({page})=>{
    // Go to URL
    await page.goto('https://jqueryui.com/droppable/');

    //Iframe
    const iframe = page.frameLocator('[class="demo-frame"]'); 

    //Drag and Drop Element 
    const dragElement = iframe.locator('[id="draggable"]');
    const dropElement = iframe.locator('[id="droppable"]');

    await dragElement.dragTo(dropElement);

})