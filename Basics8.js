//oops concept- inheritance

const Person = require("./Basics7"); //imported

class Pet extends Person
{
get location(){
    return "USA"
}
constructor(firstname,lastname){
    super (firstname,lastname)
}
}
let pet= new Pet("sam","san")
console.log(pet.fullname())
console.log(pet.location)


