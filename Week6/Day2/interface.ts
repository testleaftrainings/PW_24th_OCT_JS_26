export interface RBIRegulations{

    //unimplemented properties
    AccountType:string
    BankBranch:string
    IFSC_Code:string
    AccountNumber:number

    interestRatePolicy():number //unimplemented methods/method signature
    openAccount():void
    withdrawMoney():void
    auditTranx():void

}

export interface RBIPolicy{
    activateDebitCard():void
}