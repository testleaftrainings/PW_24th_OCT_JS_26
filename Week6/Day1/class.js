//properties => data
//methods => actionables
//create object by using new keyword inorder to access properties and methods
var Employee = /** @class */ (function () {
    function Employee(name, role, department, empId) {
        console.log('constructor is executed here');
        //this -> this keyword will always map's to the current class instance
        this.name = name; // i have assigned local variable to the global variable
        this.role = role;
        this.department = department;
        this.empid = empId;
    }
    //this represent current instance of the class
    //action --> method
    Employee.prototype.selfIntroduction = function () {
        console.log("Hi, I am  ".concat(this.name, ", working as ").concat(this.role, " in ").concat(this.department, " \n            and my employee id is ").concat(this.empid));
    };
    return Employee;
}());
//syntax to create the real entity or object
//const objectrefname = new classname()
var obj = new Employee('yuvarani', 'SDET', "Engineering", 1234);
//console.log(obj.name1,obj.role1,obj.department1,obj.empId);
obj.selfIntroduction();
