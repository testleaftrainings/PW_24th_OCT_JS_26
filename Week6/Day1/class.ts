//properties => data
//methods => actionables
//create object by using new keyword inorder to access properties and methods


class Employee{ //scope of the class
    //property//global variable
    // name1: string ="Yuva"
    // role1 : string = "SDET"
    // department1: string ="Project"
    // empId : number = 1234

    name:string
    role:string
    department:string
    empid:number

    constructor(name:string, role:string, department: string, empId:number){
        console.log('constructor is executed here');
        //this -> this keyword will always map's to the current class instance
        this.name = name // i have assigned local variable to the global variable
        this.role = role
        this.department = department
        this.empid = empId
        
    }

    //this represent current instance of the class
    //action --> method
    selfIntroduction(){
        console.log(`Hi, I am  ${this.name}, working as ${this.role} in ${this.department} 
            and my employee id is ${this.empid}`);
        
    }
    
}

//syntax to create the real entity or object
//const objectrefname = new classname()
const obj = new Employee('yuvarani','SDET',"Engineering",1234)
//console.log(obj.name1,obj.role1,obj.department1,obj.empId);
obj.selfIntroduction()

