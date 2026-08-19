//Creating variables using var keyword
var name = "Brenden Eich";
console.log(name);

//Redeclaration of variable declaration
var customer_age = 10;
console.log(customer_age);

var customer_age = 10;
console.log(customer_age);

//Reassignment
var pass = 10;
console.log(pass);

var pass = 300;
console.log(pass);

//Hoisting 
var hoisted;
console.log("Hosited: ", hoisted);

hoisted = 500;

//deadzones
var x = 10;
if(x == 10) {
    var varDeadZone = "Dead Zoned Variable in true";
} else {
    var varDeadZone = "Dead Zoned Variable in false block";
}

//Testing let variable in global scope (Allowed)
console.log("Dead Zoned: ", varDeadZone);