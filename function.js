//function
function decideAction(input){
    if (input === "Start"){
        return "Starting the Process";
    } else if (input === "Stop"){
        return "Stopping the Process";
    }else 
        return "Unknown Action";
}


x = decideAction("Start"); //"starting the Process"
y = decideAction("Stop");
z = decideAction("pause");

console.log(x);
console.log(y);
console.log(z);


//excercise
function exFunction(input){
    if (input === "function one"){
        return "Process of funtion one ";
    } else if (input === "function Two"){
        return "Process of funtion Two";
    }else 
        return "No Function";
}

a = exFunction("function one");
b = exFunction("function Two");
c = exFunction("No function");

console.log(a);
console.log(b);
console.log(c);


// ex 1
function add(a, b){
    return a + b;
}

add(5, 3); //8 */


//arrowFunction
const decideActionArrow = (input) => {
    switch (input){
        case "Start":
            return "Starting the Process 1";
        case "Stop":
            return "Stoping the Process 1";
        default:
            return "Unknown Action 1"
    }
}

a = decideActionArrow("Start");
b = decideActionArrow("Stop");
c = decideActionArrow("Pause");

console.log(a);
console.log(b);
console.log(c);
 

