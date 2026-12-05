import { EmployeeSignup } from "./accessmodifier";

class hr extends EmployeeSignup{

    dep:string// property that is specific to hr class

    constructor(){
       super()
        this.dep = 'QA'
    }
    empUpdate(){
        console.log(this.department = "Dev");
        
        console.log(this.ePhno,this.dep);
        
    }
}

const obj = new hr()
obj.empUpdate()