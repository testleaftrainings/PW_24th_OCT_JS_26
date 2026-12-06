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
var browser2 = /** @class */ (function () {
    function browser2() {
    }
    browser2.prototype.lauchBrowser = function () {
        console.log('browser started');
    };
    return browser2;
}());
var LoginPage2 = /** @class */ (function (_super) {
    __extends(LoginPage2, _super);
    function LoginPage2() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    LoginPage2.prototype.login = function () {
        console.log('Login done');
    };
    return LoginPage2;
}(browser2));
var DashboardPage = /** @class */ (function (_super) {
    __extends(DashboardPage, _super);
    function DashboardPage() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    DashboardPage.prototype.dashboard = function () {
        console.log('Dashboard opened');
    };
    return DashboardPage;
}(browser2));
var obj3 = new DashboardPage();
obj3.dashboard();
obj3.lauchBrowser();
var obj4 = new LoginPage2();
obj4.login();
