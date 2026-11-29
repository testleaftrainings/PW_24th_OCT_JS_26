import test from "@playwright/test";
import { parse } from "csv-parse/sync";
import fs from "fs";
import path from "path";

let value = fs.readFileSync('Data/leaftaps.csv','utf-8')
console.log(value);

/* 
tcid,username,password
tc001,democsr,crmsfa
tc002,demoCSR2,crmsfa */


//relative path to read data from csv file
// let value1:any[] = parse(value,{skip_empty_lines:true,columns:true})
// console.log(value1);

//absolute path to read data from csv file
let value2:any[] = parse(fs.readFileSync(path.join(__dirname,'../../../Data/leaftaps.csv')),
{columns:true,skip_empty_lines:true})

console.log(__dirname);


/* 
[
  { tcid: 'tc001', username: 'democsr', password: 'crmsfa' },
  { tcid: 'tc002', username: 'demoCSR2', password: 'crmsfa' }
]
 */

//for loop to iterate 2 set of data

for(let details of value2){
test(`Learn to read csv file ${details.tcid}`,async({page})=>{
    await page.goto('https://leaftaps.com/opentaps/control/login')

    await page.locator('//input[@id="username"]').fill(details.username)

    await page.locator('//input[contains(@name,"PASS")]').fill(details.password)

    await page.locator('//input[@class="decorativeSubmit"]').click()

    await page.locator("//a[normalize-space()='CRM/SFA']").click()
})
}