//closure
function outer(){
    let message="hello world";
function inner(){
    console.log(message);
}
return inner //inner function stopped execution here 
}
//outer function assigned to a different variable outside
const greet= outer();// calling the greet function, outer function is being called
greet() //closure
