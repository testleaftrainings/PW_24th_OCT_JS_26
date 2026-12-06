class browser2{
    lauchBrowser(){
        console.log('browser started');
        
    }
}
class LoginPage2 extends browser2{
    login(){
        console.log('Login done');
        
    }
}

class DashboardPage extends browser2{

    dashboard(){
        console.log('Dashboard opened');
        
    }
}

const obj3 = new DashboardPage()
obj3.dashboard()
obj3.lauchBrowser()

const obj4 = new LoginPage2()
obj4.login()