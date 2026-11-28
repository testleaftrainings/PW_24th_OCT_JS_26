//union type
//alias name for datatypes

//let empName:string


type facebookUserName = string | number |boolean //facebookUserName is the new customized 
//alias name of 3 datatypes 

let enterUserName:facebookUserName = 'yuvarani'
//enterUserName = false

//alias name for values

type standardPwBrowser = 'chrome' | 'edge' | 'firefox' | 'safari'

function selectAutomationBrowser(browserName: standardPwBrowser){ //browserName is local variable
    //to fetch the argument value firefox into the function block
switch (browserName.toLowerCase()) {
    case "chrome":
        console.log('chrome browser is successfully launched');
        break;
        case "edge":
        console.log('edge browser is successfully launched');
        break;
        case "firefox":
        console.log('firefox browser is successfully launched');
        break;
        case "safari":
        console.log('safari browser is successfully launched');
        break;
       }
}

selectAutomationBrowser('firefox')

//intersection -->&

type admin ={
    adminName: string,
    privilege : string
}

type employee ={
    name: string,
    empId: number
}

type QA = admin & employee

/* Note here QA is holding 
adminName: string,
    privilege : string
    name: string,
    empId: number
     */

    const QaProfile :QA ={
        name: "Yuva",
    empId: 1234,
 adminName: "Testleaf",
    privilege : "server"
}

console.log(QaProfile.adminName);
console.log(QaProfile);

