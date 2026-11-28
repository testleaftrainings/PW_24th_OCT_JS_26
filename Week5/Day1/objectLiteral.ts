/* let firstName:string = 'yuva'
let lastName = 'S' */

//object lteral is simplest way to create object in TS it's collection of
//key-value pairs enclosed within curly braces{}

let user1 ={ //user1 is the object
    firstName:"yuvarani", //firstName ->key, "yuvarani -> value"
    lastName:"s",
    mobNumber:809756789
}

console.log(typeof user1);
console.log(user1.firstName);
console.log(user1);

//explicit inference in object

let user2 :{ //user2 is the object
    first_Name:string, //firstName ->key, "yuvarani -> value"
    "123lastName": string,
    "#mobNumber":number
}={
    first_Name:"yuvarani", //firstName ->key, "yuvarani -> value"
    
    "#mobNumber":809756789,
    "123lastName":"s",
}

console.log(user2["123lastName"]);
console.log(user2["#mobNumber"]);

