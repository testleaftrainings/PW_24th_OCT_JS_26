import { RBIPolicy, RBIRegulations } from "./interface";

abstract class Basebank implements RBIRegulations, RBIPolicy{
    AccountType: string='savings'
    abstract BankBranch: string;
    abstract IFSC_Code: string;
    abstract AccountNumber: number;

    auditTranx(): void {
        console.log('Auditing all the accounts');
        
    }
    activateDebitCard(): void {
        console.log('Activate your debit card');
        
    }
    openAccount(): void {
        console.log('open account for 1000 applicants');
        
    }

    abstract withdrawMoney(): void 
    abstract interestRatePolicy(): number
}

export class SBIbank extends Basebank{
    BankBranch: string ='Anna Nagar'
    IFSC_Code: string = "SBI23456"
    AccountNumber: number = 56798765445

    interestRatePolicy(): number {
        return 5
    }
    withdrawMoney(): void {
        console.log('withdrawal limit is 1000');
        
    }
}

class HDFC extends Basebank{
BankBranch: string ='kkNagar'
    IFSC_Code: string = "HDFC23456"
    AccountNumber: number = 5679798765445

    interestRatePolicy(): number {
        return 10
    }
    withdrawMoney(): void {
        console.log('withdrawal limit is 10000');
        
    }

}

class Axis extends Basebank{
BankBranch: string ='Avadi'
    IFSC_Code: string = "AXI23456"
    AccountNumber: number = 9876587656

    interestRatePolicy(): number {
        return 7
    }
    withdrawMoney(): void {
        console.log('withdrawal limit is 15000');
        
    }

}

/* Notes:

interface can have only rules=> unimplemented methods /method signature
abstract class => can have both implemented as well as unimplemented methods
class can have only implemented methods
we cant create object for abstract class and interface
*/