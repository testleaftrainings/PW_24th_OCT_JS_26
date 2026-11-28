/* Types of enum
Numeric enum(default)
values are auto assigned starting from 0
can also manually assign values
 */
var browserStatus;
(function (browserStatus) {
    browserStatus[browserStatus["open"] = 0] = "open";
    browserStatus[browserStatus["closed"] = 1] = "closed";
    browserStatus[browserStatus["incognito"] = 2] = "incognito";
    browserStatus[browserStatus["crash"] = 3] = "crash";
})(browserStatus || (browserStatus = {}));
var browser = browserStatus.crash;
console.log(browser);
//string enum
var Testresults;
(function (Testresults) {
    Testresults["pass"] = "Test passed";
    Testresults["fail"] = "Test failed";
    Testresults["skip"] = "Test skipped";
})(Testresults || (Testresults = {}));
console.log(Testresults);
console.log(typeof Testresults);
function logtestresults1(results) {
    console.log("the test result is ".concat(results));
}
logtestresults1(Testresults.pass);
//heterogeneous enum
//combination of both string and numeric enum
var TestResults;
(function (TestResults) {
    TestResults[TestResults["pass1"] = 0] = "pass1";
    TestResults["fail1"] = "Test failed";
    TestResults["skip1"] = "TC";
    TestResults[TestResults["closed"] = 0.7] = "closed";
    TestResults[TestResults["step"] = 1.7] = "step";
})(TestResults || (TestResults = {}));
function logtestresults2(results) {
    console.log("the test result is ".concat(results));
}
logtestresults2(TestResults.pass1);
console.log(TestResults.step);
