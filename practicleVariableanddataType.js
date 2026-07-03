//---Primitive Data Type ----
// String: Textual data

greeting = "Hello";
console.log(`${greeting} data type is ${typeof greeting}`);
console.log(``);


// Number: Floating-point and integer
integer = 42;
console.log(`${integer} data type is ${typeof integer}`);
console.log(`${integer}`);

flotingPoint =3.14;
console.log(`${flotingPoint} data type is ${typeof flotingPoint}`);

//Bigint: arbitrary pecision integers ( note the 'n' suffix)
bigNumber = 90000000000n;
console.log(`${bigNumber} data type is ${typeof bigNumber}`);

//object: complex data collections
user ={
    name: "Alice",
    age: 35,
    nic:"80000000v",
    nic1:80000000,
};
console.log(`${user} is the type of ${typeof user}`);
console.log(`${user.name} data type of ${typeof user.name}`);
console.log(`${user.age} data type of ${typeof user.age}`);
console.log(`${user.nic} data type of ${typeof user.nic}`);
console.log(`${user.nic1} data type of ${typeof user.nic1}`);
console.log(`${user.nic} data type of ${typeof user.nic}, ${user.nic1} data type is ${typeof user.nic1}`);


let training  = "Javascript";
var course ="Node.js";
const framework = "Express.js";
//framework = "React.js"; //this will throw an error bcs 'framewok' is a const

training = "traing course";
course = "heeee"; // this will not error appear. bcs those are varibles let and var 

