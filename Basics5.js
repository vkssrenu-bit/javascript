//string functions
let day="tuesday"
console.log(day.length)

let subday=day.slice(0,4) //excluding the last index
console.log(subday)

//dividing into 2 arrays
let splitday=day.split("s") // splits to tue & day
console.log(splitday[0])
console.log(splitday[1])

let date='23'
let nextdate='27'
let diff=parseInt(nextdate)-parseInt(date)// conv string to int
console.log(diff)

let newQuote= day+" is funday"
console.log(newQuote)

//find index
let val=newQuote.indexOf("day")
console.log(val)

let value=newQuote.indexOf("day",5)
console.log(value)

//how many times dasy is repeated
let count = 0
while(val!==-1){
    count++
    val=newQuote.indexOf("day",val+1)

}
console.log(count)
