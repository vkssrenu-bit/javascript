//callback hell- not recommended
function getUser(callback){
    setTimeout(()=>{
        console.log("user fetched")
        callback()
    },1000);



}
function getOrders(callback){
    setTimeout(()=>{
        console.log("order fetched")
        callback()

    },1000);

}
function processPayment(callback){
     setTimeout(()=>{
        console.log("payment processed")
        callback()

    },1000);
}
//calling functions
getUser(()=>{
    getOrders(()=>{
        processPayment(()=>{
console.log("order completed")
        })
    })
})