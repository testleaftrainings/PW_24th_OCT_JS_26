import test, { expect } from "@playwright/test";

test('learn to download file',async({page})=>{
    await page.goto('https://leafground.com/file.xhtml')
    //register event listener

    let downloadRef = page.waitForEvent('download')

    //trigger the click action
    await page.locator("//span[text()='Download']").click()

    //resolve the listener promise and store the download ref 
    const fileDownload = await downloadRef

    //relative path
    await fileDownload.saveAs('Data/test1.jpeg')

    //save the file with suggested filename
    await fileDownload.saveAs(`Data/${fileDownload.suggestedFilename()}`) //browser suggested name

    //to verify the download

    expect(fileDownload).toBeTruthy()
})