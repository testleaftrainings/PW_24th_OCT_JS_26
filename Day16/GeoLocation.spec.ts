import test from '@playwright/test';

test.use({

    geolocation: {  latitude: 57.6429592 , longitude: -9.9649806 },
    permissions: ['geolocation','notifications']
})

test("GeoLocation",async({page})=>{


    await page.goto("https://www.google.com/maps")
    console.log(page.url())

    await page.locator(".sVuEFc").click({force:true})

    await page.waitForTimeout(17000)
})