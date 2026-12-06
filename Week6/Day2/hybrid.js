var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var browser4 = /** @class */ (function () {
    function browser4() {
        this.browserName = 'chrome';
    }
    browser4.prototype.openBrowser = function () {
        console.log('Bowser Opened');
    };
    return browser4;
}());
var LoginPage4 = /** @class */ (function (_super) {
    __extends(LoginPage4, _super);
    function LoginPage4() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    LoginPage4.prototype.login = function () {
        console.log('Login successfull');
    };
    return LoginPage4;
}(browser4));
var HomePage4 = /** @class */ (function (_super) {
    __extends(HomePage4, _super);
    function HomePage4() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    HomePage4.prototype.home = function () {
        console.log('Home page loaded');
    };
    return HomePage4;
}(LoginPage4));
var ReportPage = /** @class */ (function (_super) {
    __extends(ReportPage, _super);
    function ReportPage() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ReportPage.prototype.report = function () {
        console.log('report opened');
    };
    return ReportPage;
}(browser4));
var homeObj = new HomePage4();
console.log(homeObj.browserName);
homeObj.home();
homeObj.login();
homeObj.openBrowser();
var rep = new ReportPage();
rep.report();
