/* Types of enum
Numeric enum(default)
values are auto assigned starting from 0
can also manually assign values
 */

enum browserStatus{
    open,
    closed,
    incognito,
    crash
}

let browser:browserStatus = browserStatus.crash
console.log(browser);


//string enum

enum Testresults{
    pass ="Test passed",
    fail = "Test failed",
    skip = "Test skipped"
}

console.log(Testresults);
console.log(typeof Testresults);


function logtestresults1(results:Testresults){
    console.log(`the test result is ${results}`);
    
}

logtestresults1(Testresults.pass)

//heterogeneous enum
//combination of both string and numeric enum

enum TestResults{
    pass1,
    fail1 = 'Test failed',
    skip1 = 'TC',
    closed = 0.7,
    step
}

function logtestresults2(results:TestResults){
    console.log(`the test result is ${results}`);
    
}
logtestresults2(TestResults.pass1)
console.log(TestResults.step);


