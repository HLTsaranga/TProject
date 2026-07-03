// if else is else
let score = 75;

if(score >= 90){
    console.log("Grade: A");
} else if(score >= 80){
    console.log("Grade: B");
} else {
    console.log("Grade: C or Lower");
}
    
 
//excercise
let Marks = 90;

if(Marks >= 75){
    console.log("Grade: A");
} else if(Marks >= 65){
    console.log("Grade: B");
} else if(Marks >= 55){
    console.log("Grade: C");  
} else if(Marks >= 35){
    console.log("Grade: S");  
} else {
    console.log("Grade: F");
}

//switch case
let day = "Friday";

switch (day){
    case "Monday":
        console.log("Start of the work week");
        break;
    case "Friday":
        console.log("Almost the weekend");
        break;
    default:
        console.log("Just Another Day");
}
