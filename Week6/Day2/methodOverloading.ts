class browserNew{

    loadApplication(url:string):void //method signature
    loadApplication(url:string,browserName:string) :void

    loadApplication(url:string, browserName?:string){

        if(browserName){
            console.log(`launch the ${url} in the browser`);
            
        }
        else{
            console.log(`launch the ${url}`);
            
        }
    }
}

let br = new browserNew()
//br.loadApplication('www.google.com')
br.loadApplication('www.google.com','chrome')