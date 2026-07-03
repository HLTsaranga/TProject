const users = [
    { id: 1, name: "Alice", active: true},
    { id: 2, name: "Bob", active: false},
];
//container: filter for active users, then map to get just the
const activeNames =  users
    .filter((user) => user.active)
    .map((user) => console.log(user.name));

const numbers = [1,2,3,4,5];

const printNumbers = numbers.map((i) => console.log(i));


