var browserNew = /** @class */ (function () {
    function browserNew() {
    }
    browserNew.prototype.loadApplication = function (url, browserName) {
        if (browserName) {
            console.log("launch the ".concat(url, " in the browser"));
        }
        else {
            console.log("launch the ".concat(url));
        }
    };
    return browserNew;
}());
var br = new browserNew();
//br.loadApplication('www.google.com')
br.loadApplication('www.google.com', 'chrome');
