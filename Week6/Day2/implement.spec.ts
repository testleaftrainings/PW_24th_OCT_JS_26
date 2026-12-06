import {test  } from "@playwright/test";
import { SBIbank } from "./abstract";

test('Implementation of SBI bank',async()=>{
    const bank = new SBIbank()
    console.log(bank.AccountNumber);
    console.log(bank.AccountType);
    console.log(bank.IFSC_Code);
    console.log(bank.BankBranch)
    bank.withdrawMoney()
    bank.openAccount()
    console.log(bank.interestRatePolicy())
    bank.auditTranx()
    bank.activateDebitCard()
})