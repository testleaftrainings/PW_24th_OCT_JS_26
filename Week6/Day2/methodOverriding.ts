class browser5{
    launchBrowser(){
        console.log('chrome browser');
        
    }
}

class EdgeBrowser extends browser5{

    launchBrowser() {
        super.launchBrowser()
        console.log('Edge browser');
        
    }
}

class FirefoxBrowser extends EdgeBrowser{
    launchBrowser(): void {
        console.log('Firefox browser');
        
    }
}

const obj5 = new EdgeBrowser()
obj5.launchBrowser()