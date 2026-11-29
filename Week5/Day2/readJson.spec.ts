import { test } from "@playwright/test";
import login from "../../../Data/leaf.json";

test.describe.serial('running serial mode',()=>{


for(let value of login){
test(`learn to read json file ${value.TestCaseID}`,async({page})=>{

    await page.goto('https://leaftaps.com/opentaps/control/login')

    await page.locator('//input[@id="username"]').fill(value.userName)

    await page.locator('//input[contains(@name,"PASS")]').fill(value.password)

    await page.locator('//input[@class="decorativeSubmit"]').click()

    await page.locator("//a[normalize-space()='CRM/SFA']").click()
})
}
})

let data = login[0]
test.only(`learn to read single json file ${data.TestCaseID}`,async({page})=>{

    await page.goto('https://leaftaps.com/opentaps/control/login')

    await page.locator('//input[@id="username"]').fill(data.userName)

    await page.locator('//input[contains(@name,"PASS")]').fill(data.password)

    await page.locator('//input[@class="decorativeSubmit"]').click()

    await page.locator("//a[normalize-space()='CRM/SFA']").click()
})