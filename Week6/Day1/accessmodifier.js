"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeSignup = void 0;
var EmployeeSignup = /** @class */ (function () {
    function EmployeeSignup() {
        console.log('am default constructor');
        this.eName = 'Hari';
        EmployeeSignup.eid = 'Emp123';
        this.ePhno = 6856789;
        this.eSalary = 56757;
    }
    EmployeeSignup.prototype.printDetails = function () {
        console.log("The emp details ".concat(this.eName, " : ").concat(EmployeeSignup.eid, "\n            : ").concat(this.ePhno, " : ").concat(this.eSalary));
    };
    Object.defineProperty(EmployeeSignup.prototype, "readData", {
        get: function () {
            return this.eSalary;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EmployeeSignup.prototype, "writeData", {
        set: function (newSal) {
            this.eSalary = newSal;
        },
        enumerable: false,
        configurable: true
    });
    return EmployeeSignup;
}());
exports.EmployeeSignup = EmployeeSignup;
// const emp1 = new EmployeeSignup()
// console.log(EmployeeSignup.eid);
// emp1.printDetails()
// console.log(emp1.readData);
// emp1.writeData=898989
// console.log(emp1.readData);
