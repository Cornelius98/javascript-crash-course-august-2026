//Create let variable
let name = "Brenden Eich";
console.log("JavaScript Founder: ", name);

//Redeclaration of variable name (let keyword does not allow)
// let name = "Edward and Sammy";
// console.log(name);

//Reassignment
let customer_age = 78;
console.log("Customer Age: ", customer_age);

customer_age = 150;
console.log("Customer Age Reassignrd: ", customer_age);

//Hoisting 
let hosited;
console.log("Hosited: ", hosited);

//Block scoping 
let x = 10;
if(x == 10){
    let block_variable = "Block Variable";
    console.log("Block scoped variable: ", block_variable);
}

//Testing let variable in global scope (Not allowed)
console.log("Block scoped variable: ", block_variable);