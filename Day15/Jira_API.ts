import axios from "axios"

let email_id='dilipkumaar2005@gmail.com'
let api_token='ATATT3xFfGF0l5mg11gIUeEciPDbr6b8js5YrDkPsnBXI0gtiJGVOMll72qSrbXHShmqfIVJSykWhky3luekbp9LkyHa-7X3NTHBONtgdWhKzGo70UrJ0N_IK4jhes_xL8WvBPuqbX4rk_JQa-ovqO_9yF5urYcOseqEbIHbO-Q33A60m_7rAXc=52F6AA88'
let project_key='TLPW'
let endpoint_uri_post='https://dilipkumaar2005-1797657488918.atlassian.net//rest/api/3/issue/'
//6288fb40f0302e0068c0879c
let issue_id:any

async function createJiraIssue(summary:string,description:string){

    const dataBody={

        "fields":{

"assignee":{
    "id":"6288fb40f0302e0068c0879c"
},
"project":{
    "key":project_key
},

"issuetype":{
    "name":"Task"
},
"summary":summary,
"description":description
}
        }

//API call        
const response= await axios.post(endpoint_uri_post,dataBody,{

headers:{
    'Content-Type':'application/json',
},

auth:{
    username: email_id,
    password: api_token
}

}
)

const responseData=response.data
console.log('Issue created successfully:',responseData)

issue_id=responseData.id
console.log('Issue ID:',issue_id)

    }

createJiraIssue('Create Edit for SalesForce applicatin','Using POM and Cucumber framework for SalesForce application')
    
