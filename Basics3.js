//Arrays
var marks=Array(6)
var marks= new Array(20,40,35,10,27,100)
var marks=[20,40,35,10,27,100]
console.log(marks[2])
marks[3]=14 // externlly we can change the value of array
console.log(marks)
console.log(marks.length) //length of array

//Array functions
marks.push(65) // adds an element at the end of an array
console.log(marks)


marks.pop() //removes an element from the end of an array
console.log(marks)

marks.unshift(12) // adds an element at the beginning of the array
console.log(marks)


marks.shift() // removes an element at the beginning of the aaray
console.log(marks)

console.log(marks.indexOf(100))
console.log(marks.includes(120))

//subarray
let submarks= marks.slice(2,5) // from index 2 and excludes index 5
console.log(submarks)

//sum of array
let sum=0
for(i=0;i<marks.length;i++){
    console.log(marks[i])
     sum= sum+marks[i]
}
console.log(sum)

//reduced method to find sum of aaray
let total= marks.reduce((sum,mark)=>sum+mark,0)
console.log(total)
//reduced method to find avg of aaray
let average=marks.reduce((avg,mark)=>avg+mark/marks.length,0)
console.log(average);

// print even nos
let evenscore = []
let scores=[12,13,14,16]
for(let i=0;i<scores.length;i++){
    if (scores[i]%2==0){
        evenscore.push(scores[i])

    }
}
console.log(evenscore)

//filter method to print even nos
let newfilterevenscore= scores.filter(score=>score%2==0)
console.log (newfilterevenscore)

//map method- for mapping the elements of an array

let mappedarray =newfilterevenscore.map(score=>score*3)
console.log(mappedarray)

//total value of the mapped array
let totalval=mappedarray.reduce((sum,val)=>sum+val,0)
console.log(totalval)

//all methods in a single method
var scores1=[12,13,14,16]
let sumvalue=scores1.filter(score=>score%2==0).map(score=>score*3).reduce((sum,val)=>sum+val, 0)
console.log(sumvalue)

//string arrays
let fruits= ["Banana","Mango","Apple","Guava","Orange"]
console.log(fruits.sort())

console.log(fruits.reverse())
var scores2=[12,3,19,16,14]
console.log((scores2.sort()))

console.log(scores2.sort((a,b)=>a-b))
console.log(scores2.sort((a,b)=>b-a))
