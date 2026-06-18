//asynchronous  operation
const demo=async()=>{ // Async function
    let a=await "hello, welcome to obsqura" //no use of await here, always use await before a function, if its used before demo function it would work fine
    console.log(a)
}
console.log(1)
demo()
console.log(2)

//asynchronous to synchoronous operation
async function fetchData(){
    try {
        let response=await fakeApiCall() //calling the fakeapicall function
        console.log("data received"+response)//will not execute
    } catch (error) {
        console.error("error happened"+error.message)
        
    }
}

function fakeApiCall(){ //declaring fakeapicall returning a reject method
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            reject(new Error("failed to fetch data"));
        },1000)
    })
}
fetchData()
    
