/* let firstName:string = 'yuva'
let lastName = 'S' */
//object lteral is simplest way to create object in TS it's collection of
//key-value pairs enclosed within curly braces{}
var user1 = {
    firstName: "yuvarani", //firstName ->key, "yuvarani -> value"
    lastName: "s",
    mobNumber: 809756789
};
console.log(typeof user1);
console.log(user1.firstName);
console.log(user1);
//explicit inference in object
var user2 = {
    firstName: "yuvarani", //firstName ->key, "yuvarani -> value"
    lastName: "s",
    "#mobNumber": 809756789
};
console.log(user2.lastName);
console.log(user2["#mobNumber"]);
