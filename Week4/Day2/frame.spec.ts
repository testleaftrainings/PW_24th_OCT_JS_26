import { expect, test } from "@playwright/test";

test('Learn frames using playwright',async({page})=>{

    await page.goto('https://leafground.com/frame.xhtml')

    const allframes = page.frames();
    //includes
    //mainpage(top frame)(main frame, frame1, frame2, frame3,frame4)
    console.log(allframes.length);

    for (let i = 0; i < allframes.length; i++) {
        const url = allframes[i].url()
        console.log(`the url of the page is ${url}`);
        const title = await allframes[i].title()
        console.log(`The title of frames are ${title}`);
        
    }
//approach 1 to handle frame
    //index is not reliable
    //frame order may change -> leads to flaky test

//    await allframes[1].locator('#Click').click()
//     //await frame1.locator('#Click').click()
//     await page.waitForTimeout(2000)
//     console.log('frame1 is clicked');

//approach 2 to handle frame
//frame object

await page.frame({url:'https://leafground.com/default.xhtml'})?.locator('#Click').click()
// await frameref?.locator('#Click').click()
await page.waitForTimeout(2000)  

await page.frame({name:'frame2'})?.locator('#Click').click()
await page.waitForTimeout(2000)


//! Non-null assertion operator
expect(page.frame({url:'https://leafground.com/default.xhtml'})!.locator('#Click'))
.toContainText('Hurray! You Clicked Me.')


})

test.only('Learn to use framelocator method',async({page})=>{

     await page.goto('https://leafground.com/frame.xhtml')

    //approach 3 to handle frame
//framelocator()

const outerframe = page.frameLocator('[src="page.xhtml"]')
const innerframe = outerframe.frameLocator('#frame2')

await innerframe.locator('#Click').click()

//await page.frameLocator('[src="page.xhtml"]').frameLocator('#frame2').locator('#Click').click()


const singleframe = page.frameLocator('[src="default.xhtml"]')
await singleframe.locator('#Click').click()
expect(singleframe.locator('#Click')).toContainText('Hurray!')
    
})