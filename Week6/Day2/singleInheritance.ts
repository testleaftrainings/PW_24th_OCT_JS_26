import { extname } from "node:path";

class browser{

    browserName: string = 'Chrome'

    launchBrowser(){
        console.log('Browser launched');
        
    }
}

class LoginPage extends browser{

    login(){
        console.log('Login successful');
        
    }
}

const single = new LoginPage()
console.log(single.browserName)
single.launchBrowser()
single.login()