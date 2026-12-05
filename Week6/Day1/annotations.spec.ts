import test from "@playwright/test";

test.skip('create lead',async({page})=>{
    await page.goto('https://leaftaps.com/opentaps/control/login')
    console.log('lead is created successfully');
    
})

// test.only('Edit lead',{annotation:{
//     type:'Requirement',description:'user story id: 23180',}
// },async({page})=>{
//     await test.step('lead is edited',async()=>{
//         await page.goto('https://leaftaps.com/opentaps/control/login')
//         console.log('lead is edited successfully');
        
//     })
// })

test.fixme('duplicate lead',async({page})=>{
    await page.goto('https://leaftaps.com/opentaps/control/login')
    console.log('lead is duplicated successfully');
    
})

test.fail('delet lead @smoke',async({page})=>{
    //expect:fail
await page.goto('https://leaftaps.com/opentaps/control/login')
console.log('lead is deleted successfully');
throw new Error('failure due assertion')

})

test('sample test',{tag:"@stest"},async()=>{
test.slow()
console.log('timeout: ', test.info().timeout);

})