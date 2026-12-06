class browser4{

    browserName:string ='chrome'

    openBrowser(){
        console.log('Bowser Opened');
        
    }
}

class LoginPage4 extends browser4{

    login(){
        console.log('Login successfull');
        
    }
}

class HomePage4 extends LoginPage4{
    home(){
        console.log('Home page loaded');
        
    }
}

class ReportPage extends browser4{
    report(){
        console.log('report opened');
        
    }
}

const homeObj = new HomePage4()
console.log(homeObj.browserName)
homeObj.home()
homeObj.login()
homeObj.openBrowser()

const rep = new ReportPage()
rep.report()