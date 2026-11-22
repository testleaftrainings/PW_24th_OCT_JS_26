/* 1. number => used to represent both integer and floating point number
2. string => used to represent text data => should be within "", '', ``
3. boolean => for logical values can be either true or false
4. undefined => absence of value , variable has been declared but not assigned value
5. null = > intentional absence of any value 
6. any 
7. unknown
8. never
9. tuple */

//any => it accept any datatype

let value:any =1234
value = "welcome"
value = true
console.log(typeof value);

//unknow : this also accept all datatype and checks the type before performing any operation

let info: unknown

info ="playwrigh"
info = 100

//let result = info+10
if(typeof info === 'number'){
    console.log(info+20);
    
}else{
    console.log('info is not a number');
}

//never : it's type that represent values that never occur
//it's used for functions that throw execptions or have infinite loops

function stopExecution():never{
    throw new Error('stop the execution')
}

function add(a:number,b:number){
    //stopExecution()
let c = a+b
}
add(4,6)

//tuple : it's fixed length array with specified datatype for each element

let coursedetails:[string, number, boolean] =['playwright',101,true]
console.log(coursedetails[0]);

//type assertion => is a ts feature that tells compiler to treat value as 
// speific type without changing the actual value

let response : any ='success'

let responseValue = response as string
console.log(responseValue.length);

let responseValue1 = <string> response
console.log(responseValue1.toUpperCase());


