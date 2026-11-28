import { test } from "@playwright/test";

test('Sequential way of handling windows',async({page,context})=>{

    await page.goto('https://www.amazon.in/')

    let searchBox = page.getByLabel('Search Amazon.in')

    await searchBox.fill('phones')
    await searchBox.press('Enter')

    //step 1 : start listening for new window
    let parentWindow = context.waitForEvent('page') //create the event listener and promise is pending

    //step 2: click the product
    await page.locator('(//h2[@class="a-size-medium a-spacing-none a-color-base a-text-normal"])[1]').click()

    //step 3: capture the child window after it opens
    let childWindow = await parentWindow // resolving the promise

    const price = await childWindow.
    locator('[class="a-price aok-align-center reinventPricePriceToPayMargin priceToPay apex-pricetopay-value"]').innerText()
    console.log(price);

    console.log(await childWindow.title()); //child window title
    console.log(await page.title());
    
    await childWindow.close()

    await page.bringToFront()
    await page.locator("//a[text()='Bestsellers']").click()
    await page.waitForTimeout(3000)  
})