//promise method syntax
/* let promise=new Promise(function(resolve,reject){
}) */ //promise function has 2 parameters

//resolve method
const mypromise= Promise.resolve("hello welcome to obsqura")
mypromise.then(msg=>{
    console.log(msg)
}) 
//reject method
Promise.reject("something wrong")
.catch(error=>{
    console.log("error", error)
})

//finally method- always being executed
Promise.resolve("Hello")
.then(result=>{
console.log(result)
})
.finally(()=>{
    console.log("finally runs always")
})