console.log("Hello World");


let a=10;
let b=6;

console.log(a);
console.log(b);

console.log("a+b = "  + (a+b));
console.log("a-b = "  + (a-b));

console.log("a*b = "  + (a*b));

console.log("a/b = "  + (a/b));

console.log("a%b = "  + (a%b));

console.log("a**b = "  + (a**b));

console.log("++a = "  + (++a));



//ASSIGNMENT OPERATORS
let z=10;
 z+=4;
console.log(z); 


///COMPARISION OPEREATORS

let x=10;
let y=20;

console.log(x==y);  /// true or false   


let x1=10;
let x2="10";

console.log(x1==x2);
console.log(x1===x2);


console.log(x1!=x2);
console.log(x1!==x2);



//LOGICAL OPERATORS

let p=10;   
let q=20;

let cond1=p<q;
let cond2=q===10;

console.log("cons1 && cond2 =", cond1 && cond2);

console.log("cons1 && cond2 =", cond1 || cond2);

console.log("!()",!(q<p));


//CONDITIONAL STATEMENTS

let age =19;

if(age>=18){
    console.log("you can vote");
}
 else {
        console.log("you can't vote");
}



let mode="white";
let color;

if (mode==="dark"){
    color="black";
}

if (mode==="white"){
    color="white";
}

console.log(color);


// ODD EVEN

let numm = 11; 
if(numm%2===0){
    console.log(numm ,"even");
}
else{
    console.log(numm,"odd");
}


///ELSE IS 

let marks =69;

if(marks>80){
    console.log("GOOD");
}
 else if(marks>60) {
        console.log("pASS");
}

else{
        console.log("FAIL");
}



///TERNARY OPERATOR

let agePass=20;

let result=agePass >=20? "U can enter":"U can't";
console.log(result);

agePass>19? console.log("U can enter"):console.log("U can't");



//PRACTICE

// alert("hello!")

// let NName=prompt("HELLO")

// console.log(NName);

let promNUM=prompt("enter a number")
if(promNUM%5==0){
    console.log(promNUM,"it is multiple of 5");
}
else{ 
    console.log(promNUM,"it is not  multiple of 5");

}


//Q2
