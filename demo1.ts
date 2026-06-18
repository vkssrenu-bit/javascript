//typescript

let message1:string="hello" //provide data type of variable in typescript
console.log(message1)

//message1=2 //cannot assign string to number in ts
//console.log(message1)

let age1:number=20
console.log(age1)

let isinactive:boolean=false
console.log(isinactive)

let numarray:number[]=[1,2,3]
console.log(numarray)

let data:any="hello" //any data type can be assigned
console.log(data)
data=2
console.log(data)

//functon
function add(a:number,b:number):number // give data type
{
    return a+b
}
console.log(add(3,4))

//console.log(add(3,"4"))//type specific

//object- only after declare the datatype assign the value
let user:{
    name:string,
    age:number
}={
    name:"bob",
    age:24

}
//user.location:string=location:"canada"// cannot assign a value externally in ts


console.log(user)






