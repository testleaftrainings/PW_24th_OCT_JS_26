import test, { expect } from "@playwright/test";
import path from "node:path";

test('learn to upload file using input<type=file>',async({page})=>{

    await page.goto('https://leafground.com/file.xhtml')

    let fileUpload =page.locator('(//input[@type="file"])[1]')

    await fileUpload.setInputFiles('Data/Qeaglelogo.png')

    let fileUploadAssertion = await page.locator('[class="ui-fileupload-filename"]').innerText()
    console.log(fileUploadAssertion); //Qeaglelogo.png 12.5 KB

    expect(page.locator('[class="ui-fileupload-filename"]')).toContainText('Qeaglelogo.png 12.5 KB')
    
})

test.only('to upload file using event listener',async({page})=>{

    await page.goto('https://the-internet.herokuapp.com/upload')

    //create the event listener
    let fileUPRef = page.waitForEvent('filechooser')

    //trigger the click action
    await page.locator('[id="drag-drop-upload"]').click()

    //resolve the promise of event listener
    const upload = await fileUPRef

    //absolue path

    await upload.setFiles(path.join(__dirname,'../../../Data/Testleaflogo.png'))

    await expect(page.locator("//span[text()='Testleaflogo.png']")).toHaveText('Testleaflogo.png')
})