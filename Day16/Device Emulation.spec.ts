import test, { devices } from '@playwright/test';


test.use({
    ...devices['Nokia Lumia 520']
})

test("Device Emulation",async({page})=>{

    await page.goto("https://www.gmail.com")
    await page.waitForTimeout(7000)
    
})

