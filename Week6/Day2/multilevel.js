"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
var browser1 = /** @class */ (function () {
    function browser1() {
    }
    browser1.prototype.openBrowser = function () {
        console.log('Browser opened');
    };
    return browser1;
}());
var LoginPage1 = /** @class */ (function (_super) {
    __extends(LoginPage1, _super);
    function LoginPage1() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    LoginPage1.prototype.login = function () {
        console.log('Login success');
    };
    return LoginPage1;
}(browser1));
var HomePage = /** @class */ (function (_super) {
    __extends(HomePage, _super);
    function HomePage() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    HomePage.prototype.searchProduct = function () {
        console.log('product searched');
    };
    return HomePage;
}(LoginPage1));
var obj1 = new HomePage();
obj1.login();
obj1.openBrowser();
obj1.searchProduct();
