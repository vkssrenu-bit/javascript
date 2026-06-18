//callback function
function greet(name,callback){ //declared greet function
    console.log("hello" +name)

    callback()//after executionof  greet function callbackfunction is executed



}
function sayBye(){ //callback function
console.log("bye")
}
//call greet function
greet("Renuka", sayBye)