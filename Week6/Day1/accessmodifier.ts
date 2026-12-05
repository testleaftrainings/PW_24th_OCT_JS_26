export class EmployeeSignup{

    public eName:string
    public static eid :string
    protected readonly ePhno :number
    private eSalary :number
    public department : string

    constructor(){ //first the special method called while creating object with new keyword
        console.log('am default constructor');
        
        this.eName='Hari'
        EmployeeSignup.eid = 'Emp123'
        this.ePhno = 6856789
        this.eSalary = 56757
        this.department = 'Testing'

    }

    // constructor(){

    // }
    printDetails(){
        console.log(`The emp details ${this.eName} : ${EmployeeSignup.eid}
            : ${this.ePhno} : ${this.eSalary}`);
        
    }

    public get readData(){//this block is to read data of a private accessmodifier
        return this.eSalary
    }

    public set writeData(newSal:number){// this block is to write/modify data of private access modifier
        this.eSalary=newSal
    }
}
const emp1 = new EmployeeSignup()
console.log(EmployeeSignup.eid);
emp1.printDetails()
console.log(emp1.readData);
emp1.writeData=898989
console.log(emp1.readData);


