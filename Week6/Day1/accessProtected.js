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
var accessmodifier_1 = require("./accessmodifier");
var hr = /** @class */ (function (_super) {
    __extends(hr, _super);
    function hr() {
        var _this = _super.call(this) || this;
        _this.dep = 'QA';
        return _this;
    }
    hr.prototype.empUpdate = function () {
        console.log(this.ePhno, this.dep);
    };
    return hr;
}(accessmodifier_1.EmployeeSignup));
var obj = new hr();
obj.empUpdate();
