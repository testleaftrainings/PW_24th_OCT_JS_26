//union type
//alias name for datatypes
//alias name of 3 datatypes 
var enterUserName = 'yuvarani';
function selectAutomationBrowser(browserName) {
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
selectAutomationBrowser('firefox');
/* Note here QA is holding
adminName: string,
    privilege : string
    name: string,
    empId: number
     */
var QaProfile = {
    name: "Yuva",
    empId: 1234,
    adminName: "Testleaf",
    privilege: "server"
};
console.log(QaProfile.adminName);
console.log(QaProfile);
