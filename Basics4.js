// older method, normal method
function add(a,b){
    return a+b
}
let sum= add(2,3) //function called here
console.log(sum)

//Anonymus method- fn assigned to a variable
let sumOfIntegers= function(c,d){
    return c+d
}
console.log(sumOfIntegers(2,3))

//New method using arrow function
let sumOfNumbers= (c,d)=>c+d
console.log(sumOfNumbers(2,3))
