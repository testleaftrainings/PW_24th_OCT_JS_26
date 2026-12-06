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
var browser5 = /** @class */ (function () {
    function browser5() {
    }
    browser5.prototype.launchBrowser = function () {
        console.log('chrome browser');
    };
    return browser5;
}());
var EdgeBrowser = /** @class */ (function (_super) {
    __extends(EdgeBrowser, _super);
    function EdgeBrowser() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    EdgeBrowser.prototype.launchBrowser = function () {
        _super.prototype.launchBrowser.call(this);
        console.log('Edge browser');
    };
    return EdgeBrowser;
}(browser5));
var FirefoxBrowser = /** @class */ (function (_super) {
    __extends(FirefoxBrowser, _super);
    function FirefoxBrowser() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    FirefoxBrowser.prototype.launchBrowser = function () {
        console.log('Firefox browser');
    };
    return FirefoxBrowser;
}(EdgeBrowser));
var obj5 = new EdgeBrowser();
obj5.launchBrowser();
